import { describe, expect, it } from 'vitest'
import { loadModule, modules, moduleLoaders } from '../content/registry'
import { references } from '../content/references'
import { questions } from '../content/questions'
import { cases } from '../content/cases'
import { flashcards } from '../content/flashcards'
import { glossary } from '../content/glossary'
import type { Block, ModuleContent } from '../content/types'
import { toolList } from '../components/tools/meta'
import { entities as srbctEntities } from '../components/tools/srbctData'
import { ageSite } from '../components/tools/ageSiteData'

const moduleIds = new Set(modules.map((m) => m.id))
const staticRoutes = new Set(['/', '/tools', '/practice', '/quiz', '/cases', '/flashcards', '/glossary', '/references', '/settings'])

function blockStrings(block: Block): string[] {
  switch (block.kind) {
    case 'p':
      return [block.text]
    case 'list':
      return block.items
    case 'table':
      return [...block.head, ...block.rows.flat(), block.caption ?? '']
    case 'callout':
      return [block.title ?? '', ...(Array.isArray(block.body) ? block.body : [block.body])]
    case 'compare':
      return block.columns.flatMap((c) => [c.title, ...c.points])
    case 'flow':
      return [block.title ?? '', ...block.steps]
    case 'entity':
      return [block.entity.name, block.entity.aka ?? '', block.entity.summary ?? '', ...block.entity.rows.flat()]
    case 'defs':
      return block.items.flat()
    default:
      return []
  }
}

function moduleStrings(content: ModuleContent): string[] {
  return [...content.objectives, ...content.mustKnow, ...content.sections.flatMap((s) => s.blocks.flatMap(blockStrings))]
}

const citationKeys = (text: string) =>
  [...text.matchAll(/\[@([^\]]+)\]/g)].flatMap((m) => m[1].split(/[;,]\s*@?/).map((k) => k.trim()).filter(Boolean))

const internalLinks = (text: string) => [...text.matchAll(/\]\((\/[^)\s]*)\)/g)].map((m) => m[1])

let contents: Record<string, ModuleContent> = {}

async function allContents() {
  if (Object.keys(contents).length) return contents
  const loaded = await Promise.all(modules.map(async (m) => [m.id, await loadModule(m.id)] as const))
  contents = Object.fromEntries(loaded)
  return contents
}

async function resolveLink(href: string): Promise<string | null> {
  const [path, anchor] = href.split('#')
  if (staticRoutes.has(path)) return anchor ? `anchor on static page ${href}` : null
  if (path.startsWith('/tools/')) return toolList.some((t) => `/tools/${t.id}` === path) ? null : `unknown tool ${href}`
  if (path.startsWith('/cases/')) return cases.some((c) => `/cases/${c.id}` === path) ? null : `unknown case ${href}`
  const id = path.slice(1)
  if (!moduleIds.has(id)) return `unknown route ${href}`
  if (!anchor) return null
  const content = (await allContents())[id]
  return content.sections.some((s) => s.id === anchor) ? null : `missing anchor ${href}`
}

describe('module registry and content', () => {
  it('has a loader for every module and 18 modules in total', () => {
    expect(modules).toHaveLength(18)
    for (const m of modules) expect(moduleLoaders[m.id], m.id).toBeTypeOf('function')
  })

  it('every module has objectives, must-know points and unique section ids', async () => {
    for (const [id, content] of Object.entries(await allContents())) {
      expect(content.objectives.length, id).toBeGreaterThanOrEqual(2)
      expect(content.mustKnow.length, id).toBeGreaterThanOrEqual(5)
      expect(content.sections.length, id).toBeGreaterThanOrEqual(3)
      const ids = content.sections.map((s) => s.id)
      expect(new Set(ids).size, `${id} duplicate section ids`).toBe(ids.length)
    }
  })

  it('every citation resolves to a reference', async () => {
    const missing: string[] = []
    for (const [id, content] of Object.entries(await allContents())) {
      for (const text of moduleStrings(content)) for (const key of citationKeys(text)) if (!references[key]) missing.push(`${id}: ${key}`)
      for (const key of content.refs ?? []) if (!references[key]) missing.push(`${id} refs: ${key}`)
    }
    for (const q of questions) {
      for (const key of q.refs ?? []) if (!references[key]) missing.push(`question ${q.id}: ${key}`)
      for (const key of citationKeys(q.explanation)) if (!references[key]) missing.push(`question ${q.id}: ${key}`)
    }
    for (const c of cases) {
      for (const key of c.refs ?? []) if (!references[key]) missing.push(`case ${c.id}: ${key}`)
      for (const text of [...c.teaching, c.pitfall ?? '']) for (const key of citationKeys(text)) if (!references[key]) missing.push(`case ${c.id}: ${key}`)
    }
    expect(missing).toEqual([])
  })

  it('every internal link points to an existing page and anchor', async () => {
    const problems: string[] = []
    const texts: [string, string][] = []
    for (const [id, content] of Object.entries(await allContents())) for (const t of moduleStrings(content)) texts.push([id, t])
    for (const g of glossary) texts.push(['glossary', g.def])
    for (const [where, text] of texts) {
      for (const href of internalLinks(text)) {
        const problem = await resolveLink(href)
        if (problem) problems.push(`${where}: ${problem}`)
      }
    }
    for (const e of srbctEntities) {
      const problem = await resolveLink(e.link)
      if (problem) problems.push(`srbct solver ${e.name}: ${problem}`)
    }
    for (const site of ageSite) {
      for (const d of site.items) {
        if (!d.link) continue
        const problem = await resolveLink(d.link)
        if (problem) problems.push(`age-site ${d.name}: ${problem}`)
      }
    }
    expect(problems).toEqual([])
  })

  it('every tool and figure referenced in content is registered', async () => {
    const toolIds = new Set(toolList.map((t) => t.id))
    for (const [id, content] of Object.entries(await allContents())) {
      for (const s of content.sections)
        for (const b of s.blocks) {
          if (b.kind === 'tool') expect(toolIds.has(b.id), `${id}: ${b.id}`).toBe(true)
        }
    }
    for (const t of toolList) expect(moduleIds.has(t.module), t.id).toBe(true)
  })
})

describe('question bank', () => {
  it('has unique ids and valid answers', () => {
    const ids = questions.map((q) => q.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const q of questions) {
      expect(moduleIds.has(q.module), q.id).toBe(true)
      expect(q.options.length, q.id).toBeGreaterThanOrEqual(4)
      expect(new Set(q.options).size, `${q.id} duplicate options`).toBe(q.options.length)
      expect(q.answer, q.id).toBeGreaterThanOrEqual(0)
      expect(q.answer, q.id).toBeLessThan(q.options.length)
      expect(q.explanation.length, q.id).toBeGreaterThan(20)
    }
  })

  it('covers every module with at least five questions', () => {
    for (const m of modules) expect(questions.filter((q) => q.module === m.id).length, m.id).toBeGreaterThanOrEqual(5)
  })

  it('does not always put the right answer in the same slot', () => {
    const slots = new Set(questions.map((q) => q.answer))
    expect(slots.size).toBeGreaterThan(2)
  })
})

describe('cases, flashcards and glossary', () => {
  it('cases are well formed', () => {
    const ids = cases.map((c) => c.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(cases.length).toBeGreaterThanOrEqual(20)
    for (const c of cases) {
      expect(moduleIds.has(c.module), c.id).toBe(true)
      expect(c.steps.length, c.id).toBeGreaterThanOrEqual(1)
      expect(c.answer, c.id).toBeLessThan(c.options.length)
      expect(new Set(c.options).size, c.id).toBe(c.options.length)
      expect(c.teaching.length, c.id).toBeGreaterThanOrEqual(2)
      // the title must not give the diagnosis away
      expect(c.title.toLowerCase().includes(c.options[c.answer].toLowerCase()), c.id).toBe(false)
    }
  })

  it('flashcards have unique ids and cover every module', () => {
    const ids = flashcards.map((f) => f.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const f of flashcards) expect(moduleIds.has(f.module), f.id).toBe(true)
    for (const m of modules) expect(flashcards.filter((f) => f.module === m.id).length, m.id).toBeGreaterThanOrEqual(5)
  })

  it('glossary terms are unique and linked to real modules', () => {
    const terms = glossary.map((g) => g.term.toLowerCase())
    expect(new Set(terms).size).toBe(terms.length)
    for (const g of glossary) if (g.module) expect(moduleIds.has(g.module), g.term).toBe(true)
  })

  it('references have the fields a citation needs', () => {
    for (const r of Object.values(references)) {
      expect(r.authors.length, r.key).toBeGreaterThan(3)
      expect(r.title.length, r.key).toBeGreaterThan(10)
      expect(r.year, r.key).toBeGreaterThan(1960)
      expect(r.year, r.key).toBeLessThanOrEqual(2026)
    }
  })
})
