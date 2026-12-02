import type { Block } from '../content/types'
import { loadModule, modules } from '../content/registry'
import { normalize, stripMarkup } from './utils'
import { toolList } from '../components/tools/meta'

export type DocType = 'module' | 'section' | 'entity' | 'tool' | 'term' | 'case' | 'page'

export interface SearchDoc {
  id: string
  type: DocType
  title: string
  context: string
  href: string
  text: string
  nTitle: string
  nContext: string
  nText: string
}

function blockText(block: Block): string[] {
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

function doc(partial: Omit<SearchDoc, 'nTitle' | 'nContext' | 'nText'>): SearchDoc {
  return {
    ...partial,
    title: stripMarkup(partial.title),
    nTitle: normalize(stripMarkup(partial.title)),
    nContext: normalize(partial.context),
    nText: normalize(stripMarkup(partial.text)),
  }
}

let indexPromise: Promise<SearchDoc[]> | null = null
let readyIndex: SearchDoc[] | null = null

export function getSearchIndex(): Promise<SearchDoc[]> {
  if (!indexPromise) {
    indexPromise = buildIndex()
      .then((docs) => (readyIndex = docs))
      .catch((error) => {
        indexPromise = null
        throw error
      })
  }
  return indexPromise
}

/** The index if it has already been built (lets the dialog render results on the first frame). */
export function peekSearchIndex(): SearchDoc[] | null {
  return readyIndex
}

async function buildIndex(): Promise<SearchDoc[]> {
  const [{ glossary }, { cases }] = await Promise.all([import('../content/glossary'), import('../content/cases')])
  const docs: SearchDoc[] = []

  const pages: [string, string, string][] = [
    ['Quiz', '/quiz', 'question bank practice test board review self-assessment'],
    ['Cases', '/cases', 'case bank unknowns practice integrated'],
    ['Flashcards', '/flashcards', 'spaced repetition review cards memorize'],
    ['Interactive tools', '/tools', 'calculator classifier solver navigator simulator'],
    ['Glossary', '/glossary', 'terms definitions vocabulary'],
    ['References', '/references', 'sources bibliography evidence citations who classification'],
    ['Settings', '/settings', 'theme dark light reset progress about'],
  ]
  for (const [title, href, text] of pages) docs.push(doc({ id: `page:${href}`, type: 'page', title, context: 'Page', href, text }))

  const contents = await Promise.all(modules.map((m) => loadModule(m.id)))
  modules.forEach((meta, i) => {
    const content = contents[i]
    docs.push(
      doc({
        id: `module:${meta.id}`,
        type: 'module',
        title: meta.title,
        context: 'Module',
        href: `/${meta.id}`,
        text: [meta.blurb, ...content.objectives, ...content.mustKnow].join(' '),
      }),
    )
    for (const section of content.sections) {
      const texts = section.blocks.flatMap(blockText)
      docs.push(
        doc({
          id: `section:${meta.id}:${section.id}`,
          type: 'section',
          title: section.title,
          context: meta.short,
          href: `/${meta.id}#${section.id}`,
          text: [...(section.keywords ?? []), ...texts].join(' '),
        }),
      )
      for (const block of section.blocks) {
        if (block.kind !== 'entity') continue
        docs.push(
          doc({
            id: `entity:${meta.id}:${section.id}:${block.entity.name}`,
            type: 'entity',
            title: block.entity.name,
            context: `${meta.short} · ${section.title}`,
            href: `/${meta.id}#${section.id}`,
            text: [block.entity.aka ?? '', ...(block.entity.tags ?? []), block.entity.summary ?? '', ...block.entity.rows.flat()].join(' '),
          }),
        )
      }
    }
  })

  for (const tool of toolList) {
    docs.push(doc({ id: `tool:${tool.id}`, type: 'tool', title: tool.title, context: 'Interactive tool', href: `/tools/${tool.id}`, text: `${tool.description} ${tool.keywords}` }))
  }
  for (const term of glossary) {
    docs.push(doc({ id: `term:${term.term}`, type: 'term', title: term.term, context: 'Glossary', href: `/glossary#${slug(term.term)}`, text: term.def }))
  }
  for (const item of cases) {
    docs.push(doc({ id: `case:${item.id}`, type: 'case', title: item.title, context: 'Case', href: `/cases/${item.id}`, text: item.presentation }))
  }
  return docs
}

export function slug(text: string) {
  return normalize(text).replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

const typeWeight: Record<DocType, number> = { tool: 5, entity: 4, section: 3, term: 3, module: 2, page: 2, case: 1 }

export function searchDocs(docs: SearchDoc[], raw: string, limit = 40): SearchDoc[] {
  const q = normalize(raw)
  if (!q) return []
  const terms = q.split(' ').filter(Boolean)
  const scored: { doc: SearchDoc; score: number }[] = []
  for (const d of docs) {
    let score = 0
    let all = true
    for (const term of terms) {
      let s = 0
      if (d.nTitle === term) s += 30
      else if (d.nTitle.startsWith(term)) s += 16
      else if (new RegExp(`(^|\\s|[-/])${escapeRegExp(term)}`).test(d.nTitle)) s += 12
      else if (d.nTitle.includes(term)) s += 8
      if (d.nContext.includes(term)) s += 2
      if (s === 0) {
        const hits = countOccurrences(d.nText, term)
        if (hits > 0) s += Math.min(6, 1.5 + hits * 0.5)
      }
      if (s === 0) {
        all = false
        break
      }
      score += s
    }
    if (!all) continue
    if (terms.length > 1 && d.nTitle.includes(q)) score += 20
    scored.push({ doc: d, score: score + typeWeight[d.type] })
  }
  scored.sort((a, b) => b.score - a.score)
  return scored.slice(0, limit).map((s) => s.doc)
}

function countOccurrences(text: string, term: string) {
  let count = 0
  let index = text.indexOf(term)
  while (index !== -1 && count < 10) {
    count++
    index = text.indexOf(term, index + term.length)
  }
  return count
}

function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/** Snippet of text around the first matching term, for result previews. */
export function snippet(d: SearchDoc, raw: string, length = 120): string {
  const text = stripMarkup(d.text)
  const terms = normalize(raw).split(' ').filter(Boolean)
  const lower = text.toLowerCase()
  let at = -1
  for (const term of terms) {
    at = lower.indexOf(term)
    if (at !== -1) break
  }
  if (at === -1) return text.slice(0, length)
  const start = Math.max(0, at - 40)
  return `${start > 0 ? '…' : ''}${text.slice(start, start + length)}${start + length < text.length ? '…' : ''}`
}
