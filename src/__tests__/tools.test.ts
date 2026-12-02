import { describe, expect, it } from 'vitest'
import { classifyInpc, classifyNeuroblastoma } from '../components/tools/inpc'
import { entities, markers, nextBestStain, presets, scoreEntities } from '../components/tools/srbctData'
import { getSearchIndex, searchDocs } from '../lib/search'

describe('INPC classifier follows Shimada 1999 / Peuchmaur 2003', () => {
  const cases: [number, 'undifferentiated' | 'poorly' | 'differentiating', 'low' | 'intermediate' | 'high', 'Favorable' | 'Unfavorable'][] = [
    [6, 'poorly', 'low', 'Favorable'],
    [17, 'poorly', 'intermediate', 'Favorable'],
    [12, 'differentiating', 'intermediate', 'Favorable'],
    [12, 'poorly', 'high', 'Unfavorable'],
    [10, 'undifferentiated', 'low', 'Unfavorable'],
    [18, 'poorly', 'low', 'Unfavorable'],
    [36, 'differentiating', 'low', 'Favorable'],
    [36, 'differentiating', 'intermediate', 'Unfavorable'],
    [59, 'differentiating', 'low', 'Favorable'],
    [60, 'differentiating', 'low', 'Unfavorable'],
    [96, 'poorly', 'low', 'Unfavorable'],
  ]
  it.each(cases)('age %i mo, %s, %s MKI → %s', (age, grade, mki, expected) => {
    expect(classifyNeuroblastoma(age, grade, mki).histology).toBe(expected)
  })

  it('stroma-rich and stroma-dominant tumors are favorable at any age', () => {
    expect(classifyInpc('gnb-intermixed', 100, 'undifferentiated', 'high').histology).toBe('Favorable')
    expect(classifyInpc('gn', 100, 'undifferentiated', 'high').histology).toBe('Favorable')
  })

  it('nodular ganglioneuroblastoma is graded by its nodule', () => {
    expect(classifyInpc('gnb-nodular', 8, 'poorly', 'low').histology).toBe('Favorable')
    expect(classifyInpc('gnb-nodular', 30, 'poorly', 'low').histology).toBe('Unfavorable')
  })
})

describe('SRBCT solver', () => {
  const expected = ['ewing', 'cic', 'dsrct', 'lbl', 'rhabdoid', 'nb']
  it.each(presets.map((p, i) => [p.label, i] as const))('preset “%s” ranks the intended entity first', (_label, i) => {
    const p = presets[i]
    const ranked = scoreEntities(p.obs, p.site, p.age)
    expect(ranked[0].entity.id).toBe(expected[i])
    expect(ranked[0].probability).toBeGreaterThan(ranked[1].probability)
  })

  it('every entity has an expectation for every marker', () => {
    for (const e of entities) for (const m of markers) expect(e.expect[m.id], `${e.id}/${m.id}`).toBeDefined()
  })

  it('suggests TdT when lymphoblastic lymphoma and Ewing sarcoma compete', () => {
    const obs = { cd99: 'pos', cd45: 'neg' } as const
    const ranked = scoreEntities(obs, 'node', 'adolescent')
    const next = nextBestStain(ranked, obs)
    expect(next?.marker.id).toBe('tdt')
  })

  it('INI1 loss puts rhabdoid tumor first regardless of site', () => {
    const ranked = scoreEntities({ ini1loss: 'pos' }, 'soft', 'child')
    expect(ranked[0].entity.id).toBe('rhabdoid')
  })
})

describe('search', () => {
  it('finds entities, markers, tools and glossary terms', async () => {
    const docs = await getSearchIndex()
    const top = (q: string) => searchDocs(docs, q).slice(0, 5).map((d) => d.href)
    expect(top('NKX2.2').some((h) => h.startsWith('/srbct') || h.startsWith('/ihc-molecular') || h.startsWith('/glossary'))).toBe(true)
    expect(top('INPC classifier')[0]).toBe('/tools/inpc-classifier')
    expect(top('Hirschsprung').some((h) => h.startsWith('/neonatal'))).toBe(true)
    expect(top('Schiller-Duval').some((h) => h.startsWith('/germ-cell') || h.startsWith('/glossary'))).toBe(true)
    expect(top('fibrolamellar').some((h) => h.startsWith('/liver-tumors'))).toBe(true)
    expect(searchDocs(docs, 'zzzz-no-such-term')).toEqual([])
  })
})
