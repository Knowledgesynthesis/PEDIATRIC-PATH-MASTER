/**
 * Typical immunoprofiles of pediatric small round cell tumors.
 * '+' usually positive (≳80%), '±' variable, '-' usually negative.
 * Sources: WHO Paediatric (2023) and Soft Tissue & Bone (2020/2026) classifications;
 * Hung 2016 (NKX2.2), Antonescu 2017 (CIC), Kao 2018 (BCOR), Gerald 1998 (DSRCT),
 * Baranov 2020 (SS18::SSX), Hata 2015 (PHOX2B).
 */
export type Expect = '+' | '-' | '±'
export type MarkerId =
  | 'cd99'
  | 'nkx22'
  | 'phox2b'
  | 'syn'
  | 'wt1n'
  | 'wt1c'
  | 'desmin'
  | 'desdot'
  | 'myog'
  | 'ck'
  | 'cd45'
  | 'tdt'
  | 'cd20'
  | 'mpo'
  | 'ini1loss'
  | 'bcor'
  | 'etv4'
  | 'ss18'

export interface Marker {
  id: MarkerId
  label: string
  pos: string
  neg: string
  weight: number
}

export const markers: Marker[] = [
  { id: 'cd99', label: 'CD99 — strong diffuse membranous', pos: 'Positive', neg: 'Negative/patchy', weight: 1 },
  { id: 'nkx22', label: 'NKX2.2', pos: 'Positive', neg: 'Negative', weight: 1.2 },
  { id: 'phox2b', label: 'PHOX2B', pos: 'Positive', neg: 'Negative', weight: 1.6 },
  { id: 'syn', label: 'Synaptophysin / chromogranin', pos: 'Positive', neg: 'Negative', weight: 1 },
  { id: 'wt1n', label: 'WT1 nuclear — N-terminal clone', pos: 'Positive', neg: 'Negative', weight: 1.1 },
  { id: 'wt1c', label: 'WT1 — C-terminal clone', pos: 'Positive', neg: 'Negative', weight: 1.2 },
  { id: 'desmin', label: 'Desmin — diffuse cytoplasmic', pos: 'Positive', neg: 'Negative', weight: 1 },
  { id: 'desdot', label: 'Desmin — dot-like paranuclear', pos: 'Positive', neg: 'Negative', weight: 1.2 },
  { id: 'myog', label: 'Myogenin / MyoD1', pos: 'Positive', neg: 'Negative', weight: 1.4 },
  { id: 'ck', label: 'Keratin (AE1/AE3)', pos: 'Positive', neg: 'Negative', weight: 1 },
  { id: 'cd45', label: 'CD45 (LCA)', pos: 'Positive', neg: 'Negative', weight: 1.1 },
  { id: 'tdt', label: 'TdT', pos: 'Positive', neg: 'Negative', weight: 1.6 },
  { id: 'cd20', label: 'CD20 / PAX5', pos: 'Positive', neg: 'Negative', weight: 1.1 },
  { id: 'mpo', label: 'MPO / lysozyme / CD117', pos: 'Positive', neg: 'Negative', weight: 1.3 },
  { id: 'ini1loss', label: 'INI1 (SMARCB1)', pos: 'Lost', neg: 'Retained', weight: 1.7 },
  { id: 'bcor', label: 'BCOR — diffuse nuclear', pos: 'Positive', neg: 'Negative', weight: 1.3 },
  { id: 'etv4', label: 'ETV4 or DUX4 — nuclear', pos: 'Positive', neg: 'Negative', weight: 1.4 },
  { id: 'ss18', label: 'SS18::SSX fusion-specific / SSX', pos: 'Positive', neg: 'Negative', weight: 1.6 },
]

export type SiteId = 'kidney' | 'adrenal' | 'bone' | 'soft' | 'headneck' | 'abdomen' | 'node'
export type AgeId = 'infant' | 'child' | 'adolescent'

export const sites: { id: SiteId; label: string }[] = [
  { id: 'kidney', label: 'Kidney' },
  { id: 'adrenal', label: 'Adrenal / paraspinal' },
  { id: 'bone', label: 'Bone' },
  { id: 'soft', label: 'Soft tissue (limb/trunk)' },
  { id: 'headneck', label: 'Head & neck / orbit / GU' },
  { id: 'abdomen', label: 'Peritoneum / bowel' },
  { id: 'node', label: 'Lymph node / mediastinum' },
]

export const ages: { id: AgeId; label: string }[] = [
  { id: 'infant', label: '< 1 year' },
  { id: 'child', label: '1–9 years' },
  { id: 'adolescent', label: '10–25 years' },
]

export interface SrbctEntity {
  id: string
  name: string
  expect: Partial<Record<MarkerId, Expect>>
  site: Partial<Record<SiteId, number>>
  age: Partial<Record<AgeId, number>>
  confirm: string
  pearl: string
  link: string
}

export const entities: SrbctEntity[] = [
  {
    id: 'ewing',
    name: 'Ewing sarcoma',
    expect: { cd99: '+', nkx22: '+', phox2b: '-', syn: '±', wt1n: '-', wt1c: '-', desmin: '-', desdot: '-', myog: '-', ck: '±', cd45: '-', tdt: '-', cd20: '-', mpo: '-', ini1loss: '-', bcor: '-', etv4: '-', ss18: '-' },
    site: { bone: 2.5, soft: 1 },
    age: { adolescent: 2, child: 0.5 },
    confirm: 'FET::ETS fusion (EWSR1::FLI1 ~85%, EWSR1::ERG ~10%) by RNA-based NGS or RT-PCR; EWSR1 break-apart FISH alone is not specific.',
    pearl: 'CD99 + NKX2.2 is a strong pair, but NKX2.2 also stains mesenchymal chondrosarcoma and olfactory neuroblastoma.',
    link: '/srbct#ewing',
  },
  {
    id: 'cic',
    name: 'CIC-rearranged sarcoma',
    expect: { cd99: '±', nkx22: '-', phox2b: '-', syn: '-', wt1n: '+', wt1c: '±', desmin: '-', desdot: '-', myog: '-', ck: '±', cd45: '-', tdt: '-', cd20: '-', mpo: '-', ini1loss: '-', bcor: '-', etv4: '+', ss18: '-' },
    site: { soft: 2, bone: 0.3 },
    age: { adolescent: 1.5 },
    confirm: 'CIC rearrangement (CIC::DUX4 most common) by RNA NGS; FISH can miss DUX4 partners.',
    pearl: 'Patchy CD99, nuclear WT1 and ETV4/DUX4 with mild pleomorphism and necrosis. Far more aggressive than Ewing.',
    link: '/srbct#round-cell-sarcomas',
  },
  {
    id: 'bcor',
    name: 'Sarcoma with BCOR alteration',
    expect: { cd99: '±', nkx22: '-', phox2b: '-', syn: '±', wt1n: '-', wt1c: '-', desmin: '-', desdot: '-', myog: '-', ck: '-', cd45: '-', tdt: '-', cd20: '-', mpo: '-', ini1loss: '-', bcor: '+', etv4: '-', ss18: '-' },
    site: { bone: 1.5, soft: 1, kidney: 0.3 },
    age: { adolescent: 1.5, infant: 0.5 },
    confirm: 'BCOR::CCNB3 / other BCOR fusion or BCOR ITD (molecular confirmation is essential, WHO 2026).',
    pearl: 'BCOR, SATB2, cyclin D1 and TLE1 co-expression; adolescent males (BCOR::CCNB3) and infants (BCOR ITD).',
    link: '/srbct#round-cell-sarcomas',
  },
  {
    id: 'erms',
    name: 'Embryonal rhabdomyosarcoma',
    expect: { cd99: '±', nkx22: '-', phox2b: '-', syn: '-', wt1n: '-', wt1c: '-', desmin: '+', desdot: '-', myog: '+', ck: '-', cd45: '-', tdt: '-', cd20: '-', mpo: '-', ini1loss: '-', bcor: '-', etv4: '-', ss18: '-' },
    site: { headneck: 2.5, abdomen: 0.5, soft: 0.5 },
    age: { child: 1.5, infant: 0.5 },
    confirm: 'PAX3/7::FOXO1 testing to document fusion-negative status (risk group).',
    pearl: 'Myogenin is usually patchy; botryoid tumors have a cambium layer.',
    link: '/soft-tissue#rms',
  },
  {
    id: 'arms',
    name: 'Alveolar rhabdomyosarcoma',
    expect: { cd99: '±', nkx22: '-', phox2b: '-', syn: '±', wt1n: '-', wt1c: '-', desmin: '+', desdot: '-', myog: '+', ck: '±', cd45: '-', tdt: '-', cd20: '-', mpo: '-', ini1loss: '-', bcor: '-', etv4: '-', ss18: '-' },
    site: { soft: 2, headneck: 1 },
    age: { adolescent: 1.2, child: 0.5 },
    confirm: 'PAX3::FOXO1 or PAX7::FOXO1 (FISH for FOXO1 break-apart or RNA NGS).',
    pearl: 'Diffuse strong myogenin. Aberrant keratin and neuroendocrine marker expression are known traps.',
    link: '/soft-tissue#rms',
  },
  {
    id: 'nb',
    name: 'Neuroblastoma',
    expect: { cd99: '-', nkx22: '-', phox2b: '+', syn: '+', wt1n: '-', wt1c: '-', desmin: '-', desdot: '-', myog: '-', ck: '-', cd45: '-', tdt: '-', cd20: '-', mpo: '-', ini1loss: '-', bcor: '-', etv4: '-', ss18: '-' },
    site: { adrenal: 3, abdomen: 1, node: 0.8, bone: 0.5, kidney: 0.5 },
    age: { infant: 2, child: 1 },
    confirm: 'MYCN FISH, ploidy and segmental chromosome aberrations for risk; urine VMA/HVA clinically.',
    pearl: 'CD99-negative. PHOX2B is the most sensitive and specific marker, including after therapy.',
    link: '/neuroblastoma',
  },
  {
    id: 'wilms',
    name: 'Wilms tumor (blastemal)',
    expect: { cd99: '±', nkx22: '-', phox2b: '-', syn: '-', wt1n: '+', wt1c: '+', desmin: '±', desdot: '-', myog: '±', ck: '±', cd45: '-', tdt: '-', cd20: '-', mpo: '-', ini1loss: '-', bcor: '-', etv4: '-', ss18: '-' },
    site: { kidney: 3.5 },
    age: { child: 1.5, infant: 0.5 },
    confirm: 'Morphology in a renal primary; look for epithelial/stromal components and nephrogenic rests; 1q gain and LOH 1p/16q for risk.',
    pearl: 'Blastema can be desmin-positive and the stroma can be myogenic — location and triphasic pattern decide.',
    link: '/renal-tumors#wilms',
  },
  {
    id: 'dsrct',
    name: 'Desmoplastic small round cell tumor',
    expect: { cd99: '±', nkx22: '-', phox2b: '-', syn: '±', wt1n: '-', wt1c: '+', desmin: '±', desdot: '+', myog: '-', ck: '+', cd45: '-', tdt: '-', cd20: '-', mpo: '-', ini1loss: '-', bcor: '-', etv4: '-', ss18: '-' },
    site: { abdomen: 3.5 },
    age: { adolescent: 1.5 },
    confirm: 'EWSR1::WT1 fusion.',
    pearl: 'Polyphenotypic: keratin + dot-like desmin + WT1 C-terminus (N-terminus negative). Nests in desmoplastic stroma.',
    link: '/srbct#dsrct',
  },
  {
    id: 'lbl',
    name: 'Lymphoblastic lymphoma/leukemia',
    expect: { cd99: '+', nkx22: '-', phox2b: '-', syn: '-', wt1n: '-', wt1c: '-', desmin: '-', desdot: '-', myog: '-', ck: '-', cd45: '±', tdt: '+', cd20: '±', mpo: '-', ini1loss: '-', bcor: '-', etv4: '-', ss18: '-' },
    site: { node: 3, bone: 1, soft: 0.3 },
    age: { child: 1, adolescent: 1 },
    confirm: 'Flow cytometry and CD3/CD79a/PAX5/CD34 IHC; T- vs B-lineage.',
    pearl: 'CD99+ and CD45 can be weak or negative — the classic Ewing mimic. TdT settles it.',
    link: '/heme#lymphoblastic',
  },
  {
    id: 'burkitt',
    name: 'Burkitt lymphoma',
    expect: { cd99: '-', nkx22: '-', phox2b: '-', syn: '-', wt1n: '-', wt1c: '-', desmin: '-', desdot: '-', myog: '-', ck: '-', cd45: '+', tdt: '-', cd20: '+', mpo: '-', ini1loss: '-', bcor: '-', etv4: '-', ss18: '-' },
    site: { abdomen: 2, headneck: 0.8, node: 1.5 },
    age: { child: 1, adolescent: 0.5 },
    confirm: 'MYC rearrangement (FISH); CD10+, BCL6+, BCL2−, Ki-67 ≈100%.',
    pearl: 'Starry-sky pattern and squared-off nuclei; ileocecal mass in a child.',
    link: '/heme#burkitt',
  },
  {
    id: 'myeloid',
    name: 'Myeloid sarcoma',
    expect: { cd99: '±', nkx22: '-', phox2b: '-', syn: '-', wt1n: '-', wt1c: '-', desmin: '-', desdot: '-', myog: '-', ck: '-', cd45: '+', tdt: '±', cd20: '-', mpo: '+', ini1loss: '-', bcor: '-', etv4: '-', ss18: '-' },
    site: { node: 1, headneck: 0.8, soft: 0.5, bone: 0.5 },
    age: { infant: 0.6, child: 0.6 },
    confirm: 'Flow cytometry/bone marrow; cytogenetics (e.g. KMT2A-r in infants, RUNX1::RUNX1T1).',
    pearl: 'Think of it in orbital or skin masses; CD43, CD68, lysozyme, MPO.',
    link: '/heme#myeloid-sarcoma',
  },
  {
    id: 'synovial',
    name: 'Synovial sarcoma (poorly differentiated)',
    expect: { cd99: '±', nkx22: '-', phox2b: '-', syn: '-', wt1n: '-', wt1c: '-', desmin: '-', desdot: '-', myog: '-', ck: '±', cd45: '-', tdt: '-', cd20: '-', mpo: '-', ini1loss: '-', bcor: '±', etv4: '-', ss18: '+' },
    site: { soft: 2, headneck: 0.5 },
    age: { adolescent: 1.5 },
    confirm: 'SS18::SSX1/2/4 fusion; the fusion-specific antibody is highly specific.',
    pearl: 'Focal keratin/EMA, TLE1 and (reduced, mosaic) INI1 — not complete loss.',
    link: '/soft-tissue#synovial',
  },
  {
    id: 'rhabdoid',
    name: 'Malignant rhabdoid tumor / AT/RT',
    expect: { cd99: '±', nkx22: '-', phox2b: '-', syn: '±', wt1n: '±', wt1c: '-', desmin: '±', desdot: '-', myog: '-', ck: '+', cd45: '-', tdt: '-', cd20: '-', mpo: '-', ini1loss: '+', bcor: '-', etv4: '-', ss18: '-' },
    site: { kidney: 2, soft: 1, headneck: 0.5, abdomen: 0.5 },
    age: { infant: 2.5, child: 0.5 },
    confirm: 'SMARCB1 (rarely SMARCA4) inactivation; germline testing in every case.',
    pearl: 'Rhabdoid cells may be scant — any small round cell tumor in an infant deserves an INI1 stain.',
    link: '/renal-tumors#rhabdoid',
  },
  {
    id: 'mcs',
    name: 'Mesenchymal chondrosarcoma',
    expect: { cd99: '+', nkx22: '+', phox2b: '-', syn: '-', wt1n: '-', wt1c: '-', desmin: '±', desdot: '-', myog: '±', ck: '-', cd45: '-', tdt: '-', cd20: '-', mpo: '-', ini1loss: '-', bcor: '-', etv4: '-', ss18: '-' },
    site: { bone: 1.5, soft: 0.5, headneck: 0.5 },
    age: { adolescent: 1 },
    confirm: 'HEY1::NCOA2 fusion; look for islands of hyaline cartilage and staghorn vessels.',
    pearl: 'An NKX2.2-positive, CD99-positive Ewing mimic — SOX9 positive; sample for cartilage.',
    link: '/bone#other',
  },
]

export type Observation = 'pos' | 'neg'

const VALUE: Record<Expect, number> = { '+': 1, '±': 0.5, '-': 0 }

export interface Evidence {
  marker: Marker
  obs: Observation
  expect?: Expect
  delta: number
}

export interface Ranked {
  entity: SrbctEntity
  score: number
  prior: number
  evidence: Evidence[]
  probability: number
}

export function scoreEntities(obs: Partial<Record<MarkerId, Observation>>, site?: SiteId, age?: AgeId): Ranked[] {
  const ranked = entities.map((entity) => {
    const prior = (site ? entity.site[site] ?? 0 : 0) + (age ? entity.age[age] ?? 0 : 0)
    const evidence: Evidence[] = []
    for (const marker of markers) {
      const o = obs[marker.id]
      if (!o) continue
      const e = entity.expect[marker.id]
      let delta = 0
      if (e === '+') delta = o === 'pos' ? 3 : -3
      else if (e === '-') delta = o === 'pos' ? -3 : 1
      else if (e === '±') delta = o === 'pos' ? 1 : 0
      delta *= marker.weight
      evidence.push({ marker, obs: o, expect: e, delta })
    }
    const score = prior + evidence.reduce((sum, ev) => sum + ev.delta, 0)
    return { entity, score, prior, evidence, probability: 0 }
  })
  const max = Math.max(...ranked.map((r) => r.score))
  const exps = ranked.map((r) => Math.exp((r.score - max) / 2.2))
  const total = exps.reduce((a, b) => a + b, 0)
  ranked.forEach((r, i) => (r.probability = exps[i] / total))
  return ranked.sort((a, b) => b.score - a.score)
}

/** Untested marker that best separates the current leading candidates. */
export function nextBestStain(ranked: Ranked[], obs: Partial<Record<MarkerId, Observation>>) {
  const top = ranked.slice(0, 4)
  let best: { marker: Marker; spread: number; ifPos: string; ifNeg: string } | null = null
  for (const marker of markers) {
    if (obs[marker.id]) continue
    const weightSum = top.reduce((s, r) => s + r.probability, 0) || 1
    const values = top.map((r) => VALUE[r.entity.expect[marker.id] ?? '±'])
    const mean = top.reduce((s, r, i) => s + r.probability * values[i], 0) / weightSum
    const spread = (top.reduce((s, r, i) => s + r.probability * (values[i] - mean) ** 2, 0) / weightSum) * marker.weight
    if (!best || spread > best.spread) {
      const pos = top.filter((r) => r.entity.expect[marker.id] === '+').map((r) => r.entity.name)
      const neg = top.filter((r) => r.entity.expect[marker.id] === '-').map((r) => r.entity.name)
      best = { marker, spread, ifPos: pos.join(', '), ifNeg: neg.join(', ') }
    }
  }
  return best && best.spread > 0.01 ? best : null
}

export const presets: { label: string; site: SiteId; age: AgeId; obs: Partial<Record<MarkerId, Observation>> }[] = [
  { label: 'Teen femur: CD99+, NKX2.2+', site: 'bone', age: 'adolescent', obs: { cd99: 'pos', nkx22: 'pos', desmin: 'neg', tdt: 'neg' } },
  { label: 'Teen thigh: patchy CD99, WT1+, ETV4+', site: 'soft', age: 'adolescent', obs: { cd99: 'neg', nkx22: 'neg', wt1n: 'pos', etv4: 'pos' } },
  { label: 'Peritoneal masses in a young man', site: 'abdomen', age: 'adolescent', obs: { ck: 'pos', desdot: 'pos', wt1c: 'pos', wt1n: 'neg' } },
  { label: 'Mediastinal mass: CD99+, CD45 negative', site: 'node', age: 'adolescent', obs: { cd99: 'pos', cd45: 'neg', nkx22: 'neg' } },
  { label: 'Infant kidney mass with eosinophilic cells', site: 'kidney', age: 'infant', obs: { ini1loss: 'pos', ck: 'pos', wt1n: 'neg' } },
  { label: 'Toddler adrenal mass', site: 'adrenal', age: 'child', obs: { phox2b: 'pos', syn: 'pos', cd99: 'neg' } },
]
