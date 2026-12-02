import type { ModuleContent } from '../types'
import { defs, entity, figure, keyPoint, pearl, pitfall, section, table, tool, ul, update } from '../dsl'

const content: ModuleContent = {
  objectives: [
    'Classify a neuroblastic tumor with the INPC: category, grade, MKI and favorable/unfavorable histology.',
    'Explain which genomic markers enter risk stratification and why.',
    'Stage with INRGSS and outline the 2021 COG risk rules that depend on pathology.',
    'Handle neuroblastoma specimens and post-treatment resections correctly.',
  ],
  mustKnow: [
    'Neuroblastoma is the most common extracranial solid tumor of childhood; ~90% are diagnosed before 5 years, median ~18 months.',
    'INPC categories: neuroblastoma (stroma-poor), ganglioneuroblastoma intermixed (stroma-rich), ganglioneuroma (stroma-dominant), ganglioneuroblastoma nodular (composite) [@shimada-1999].',
    'MKI per 5,000 tumor cells: low < 100 (< 2%), intermediate 100–200 (2–4%), high > 200 (> 4%).',
    'Favorable neuroblastoma: < 18 months with poorly differentiated or differentiating histology and low/intermediate MKI; 18 months–5 years only if differentiating with low MKI. Everything else — and all stroma-poor tumors at ≥ 5 years — is unfavorable.',
    'MYCN amplification (~20–25%) is the strongest adverse biomarker; 11q loss marks high risk among non-amplified tumors.',
    'INRGSS: L1 (no image-defined risk factors), L2 (≥1 IDRF), M (distant metastasis), MS (< 18 months, metastases limited to skin, liver and <10% marrow) [@monclair-2009].',
    'COG v2 (2021): all L1 tumors are low risk except MYCN-amplified tumors with macroscopic residual disease; MYCN-amplified L2 and M tumors are high risk; segmental aberrations are counted across 1p, 11q, 3p, 4p loss and 1q, 2p, 17q gain [@irwin-2021].',
    'PHOX2B is the most sensitive and specific neuroblastic marker, including in treated tumors and bone marrow [@hata-2015].',
  ],
  sections: [
    section(
      'overview',
      'Clinical and biologic overview',
      [
        ul(
          'Origin: sympathoadrenal neural crest — adrenal medulla (~40%), retroperitoneal and posterior mediastinal sympathetic chain, pelvis, neck.',
          'Presentation: abdominal mass, bone pain, periorbital ecchymoses (“raccoon eyes”), Horner syndrome, “blueberry muffin” skin nodules in infants, opsoclonus–myoclonus (paraneoplastic, often with favorable tumors).',
          'Urinary catecholamine metabolites (VMA, HVA) are raised in most cases.',
          'Familial neuroblastoma is rare and mostly due to germline **ALK** (or **PHOX2B**, with congenital central hypoventilation or Hirschsprung disease).',
        ),
        update('Biologically, high-risk neuroblastoma is unified by a telomere maintenance mechanism (MYCN amplification, TERT rearrangement or ALT/ATRX loss); tumors without one tend to regress or mature [@ackermann-2018].'),
      ],
      ['epidemiology', 'catecholamines', 'opsoclonus', 'ALK', 'PHOX2B', 'telomere'],
    ),
    section(
      'inpc',
      'INPC histology',
      [
        figure('nb-spectrum'),
        defs(
          ['Neuroblastoma (Schwannian stroma-poor)', '< 50% stroma. Subtypes: **undifferentiated** (no neuropil, no differentiating cells), **poorly differentiated** (neuropil, ≤ 5% differentiating neuroblasts), **differentiating** (> 5% differentiating neuroblasts, usually abundant neuropil).'],
          ['Ganglioneuroblastoma, intermixed (stroma-rich)', '> 50% Schwannian stroma with microscopic, intermixed nests of neuroblastic cells at various stages of maturation. Always favorable.'],
          ['Ganglioneuroma (stroma-dominant)', 'Maturing (scattered maturing and mature ganglion cells) or mature (mature ganglion cells with satellite cells). Benign.'],
          ['Ganglioneuroblastoma, nodular (composite)', 'Grossly visible, usually hemorrhagic, neuroblastoma nodule(s) within stroma-rich/dominant tissue. Graded by the nodule: favorable or unfavorable subset [@peuchmaur-2003].'],
          ['Differentiating neuroblast', 'Synchronous nuclear and cytoplasmic maturation: enlarged eccentric vesicular nucleus, single prominent nucleolus, eosinophilic/amphophilic cytoplasm at least twice the nuclear diameter.'],
        ),
        tool('inpc-classifier'),
        keyPoint([
          'Count MKI (mitotic + karyorrhectic cells) per 5,000 neuroblastic cells, estimating across random fields of the whole tumor.',
          'Grade and MKI are assessed on untreated tumor; chemotherapy induces maturation and necrosis and invalidates INPC.',
        ], 'Applying INPC correctly'),
      ],
      ['INPC', 'Shimada', 'MKI', 'ganglioneuroblastoma', 'ganglioneuroma', 'favorable histology'],
    ),
    section(
      'genomics',
      'Genomic risk markers',
      [
        table(
          ['Marker', 'Frequency', 'Meaning', 'How tested'],
          [
            ['MYCN amplification', '~20–25%', 'Rapid progression; high risk in essentially all L2, M and MS settings', 'FISH (> 4-fold MYCN signals relative to chromosome 2 reference)'],
            ['11q loss (unbalanced)', '~30–40%, mostly non-amplified', 'Adverse; marks aggressive non-amplified tumors', 'Chromosomal microarray / SNP array, FISH'],
            ['1p deletion', '~25–35%', 'Adverse; often with MYCN amplification', 'Microarray, FISH'],
            ['17q gain', 'Most common segmental change', 'Adverse in context of other SCAs', 'Microarray'],
            ['DNA index (ploidy)', 'Hyperdiploid common in infants', 'Hyperdiploidy favorable in young children; diploidy unfavorable', 'Flow cytometry'],
            ['ALK mutation/amplification', '~8–10% sporadic', 'Targetable (ALK inhibitors); hotspots F1174, R1275, F1245', 'DNA sequencing'],
            ['TERT rearrangement, ATRX alteration', 'Mainly older children, high risk', 'Telomere maintenance; poor outcome', 'Sequencing, IHC (ATRX loss)'],
          ],
          'Frequencies are approximate and vary by series.',
        ),
        pitfall('Numerical (whole-chromosome) gains are a favorable pattern; it is segmental aberrations that are adverse. A microarray report must distinguish the two.'),
      ],
      ['MYCN', '11q', '1p', '17q', 'ploidy', 'ALK', 'TERT', 'ATRX', 'segmental chromosome aberration'],
    ),
    section(
      'staging',
      'Staging and risk',
      [
        table(
          ['INRGSS stage', 'Definition'],
          [
            ['L1', 'Localized, confined to one body compartment, no image-defined risk factors (IDRFs)'],
            ['L2', 'Locoregional with ≥ 1 IDRF'],
            ['M', 'Distant metastatic disease (except MS)'],
            ['MS', 'Metastases confined to skin, liver and/or bone marrow (< 10% tumor cells) in a child < 18 months'],
          ],
          'INRG staging uses imaging before treatment rather than surgical extent [@monclair-2009].',
        ),
        table(
          ['Situation (COG v2, 2021)', 'Risk group'],
          [
            ['L1, any biology', 'Low — except MYCN-amplified L1 with macroscopic residual tumor → High'],
            ['Ganglioneuroma or GNB intermixed, L1/L2', 'Low, regardless of biomarkers'],
            ['L2 with MYCN amplification', 'High'],
            ['L2, ≥ 18 months, unfavorable histology', 'High'],
            ['M with MYCN amplification (any age)', 'High'],
            ['M, ≥ 18 months', 'High'],
            ['M, < 12 months, MYCN non-amplified', 'Intermediate'],
            ['M, 12–18 months, with any unfavorable biomarker (UH, diploid, SCA)', 'High'],
          ],
          'Selected rules where pathology decides the group; remaining L2 and MS assignments use age, histology, ploidy and segmental aberrations [@irwin-2021; @cohn-2009].',
        ),
      ],
      ['INRGSS', 'INRG', 'COG risk', 'L1', 'L2', 'MS', 'IDRF'],
    ),
    section(
      'practice',
      'Handling and reporting',
      [
        ul(
          'Biopsies: keep fresh/frozen tissue and touch preps for MYCN FISH and microarray; ensure enough viable tumor for INPC and MKI.',
          'Ganglioneuroblastoma nodular: sample every nodule — the worst nodule determines the subset.',
          'Post-therapy resections: report extent of viable tumor and maturation; do not assign INPC histology to treated tumor.',
          'Bone marrow: PHOX2B and tyrosine hydroxylase immunostains highlight small clusters of neuroblastoma cells [@hata-2015].',
        ),
        entity({
          name: 'Neuroblastoma — report checklist',
          rows: [
            ['INPC', 'Category; neuroblastoma subtype; MKI class; favorable or unfavorable histology'],
            ['Extent', 'Margins, nodes, invasion of adjacent organs, vascular invasion'],
            ['Biology', 'MYCN, ploidy, segmental aberrations (1p, 11q, 17q and others), ALK if tested'],
            ['After therapy', 'Viable tumor (estimate), maturation, necrosis'],
          ],
        }),
      ],
      ['report', 'post-treatment', 'bone marrow'],
    ),
    section(
      'pitfalls',
      'Pitfalls',
      [
        ul(
          '**Undifferentiated neuroblastoma** looks like any small round cell tumor — PHOX2B and synaptophysin, and absent CD99, are the keys.',
          '**Ganglioneuroma vs GNB intermixed**: microscopic neuroblastic nests (not just scattered maturing cells) define GNB intermixed.',
          '**Composite tumors**: an undersampled GNB nodular may be signed out as ganglioneuroma.',
          '**Adrenal hemorrhage** in a neonate can mimic a cystic neuroblastoma clinically; neuroblastic cells in the wall decide.',
          '**Ganglion cells vs rhabdomyoblasts or pheochromocytoma**: ganglion cells have satellite cells and Nissl substance; pheochromocytoma is chromogranin-strong, PHOX2B-positive in a subset — composite tumors exist.',
        ),
        pearl('Opsoclonus–myoclonus in a toddler: look carefully for a small, often favorable-histology neuroblastic tumor in chest or abdomen.'),
      ],
      ['pitfalls', 'composite', 'adrenal hemorrhage'],
    ),
  ],
  refs: ['who-peds', 'cap'],
}

export default content
