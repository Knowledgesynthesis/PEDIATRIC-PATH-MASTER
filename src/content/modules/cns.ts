import type { ModuleContent } from '../types'
import { entity, figure, keyPoint, p, pearl, pitfall, section, table, ul } from '../dsl'

const content: ModuleContent = {
  objectives: [
    'Apply the WHO CNS5 layered, integrated diagnosis to pediatric brain tumors.',
    'Separate pediatric-type from adult-type gliomas and name their defining alterations.',
    'Assign medulloblastoma histologic type and molecular group, including IHC surrogates and germline implications.',
    'Classify ependymomas by location and molecular group, and recognize the embryonal tumors of infancy.',
  ],
  mustKnow: [
    'WHO CNS5 combines histology and molecular data into an integrated diagnosis; grades are given within a tumor type in Arabic numerals [@louis-2021].',
    'Pilocytic astrocytoma is the most common pediatric brain tumor; KIAA1549::BRAF is its typical driver (cerebellum), NF1 underlies many optic pathway tumors.',
    'Diffuse midline glioma, H3 K27-altered is CNS WHO grade 4 regardless of histologic grade; H3 K27M IHC or loss of H3K27me3 with EZHIP overexpression defines it.',
    'Medulloblastoma groups: WNT (excellent outcome), SHH TP53-wildtype, SHH TP53-mutant (poor; Li–Fraumeni), non-WNT/non-SHH (groups 3 and 4) [@louis-2021; @northcott-2019].',
    'IHC surrogates: WNT = nuclear β-catenin (even patchy) + YAP1+ + GAB1−; SHH = GAB1+ + YAP1+; non-WNT/non-SHH = both negative [@ellison-2011].',
    'Germline testing in medulloblastoma: SHH infants (SUFU, PTCH1), SHH children/adolescents (TP53, ELP1), WNT with wild-type CTNNB1 (APC) [@waszak-2020].',
    'Ependymomas are classified by compartment plus molecular group: supratentorial ZFTA- or YAP1-fused, posterior fossa group A (H3K27me3 loss, EZHIP) or B, spinal (including MYCN-amplified) [@pajtler-2015].',
    'Any embryonal-looking tumor under 3 years: stain INI1 (AT/RT) and LIN28A (ETMR).',
    'DNA methylation profiling resolves many ambiguous pediatric CNS tumors [@capper-2018].',
  ],
  sections: [
    section(
      'principles',
      'WHO CNS5 principles',
      [
        ul(
          '**Layered report**: integrated diagnosis; histologic diagnosis; CNS WHO grade; molecular information.',
          '**Pediatric-type** gliomas are a separate family from adult-type (IDH-mutant, glioblastoma IDH-wildtype) gliomas.',
          '**NOS** = necessary molecular testing not done or failed; **NEC** = testing done but results do not fit a WHO type.',
          'Gene fusions are written with a double colon (KIAA1549::BRAF); WHO 2026 histone notation adds the legacy number in parentheses, e.g. H3.3 p.G35W (G34W) [@hornick-2026].',
        ),
        keyPoint('Integrated diagnosis example — “Diffuse midline glioma, H3 K27-altered (CNS WHO grade 4)”; histology: low-grade-appearing diffuse astrocytoma; molecular: H3-3A p.K28M (K27M), TP53 mutation.'),
      ],
      ['WHO CNS5', 'integrated diagnosis', 'layered report', 'NOS', 'NEC'],
    ),
    section(
      'gliomas',
      'Gliomas and glioneuronal tumors',
      [
        table(
          ['Family', 'Tumor types (examples)', 'Defining alterations'],
          [
            ['Pediatric-type diffuse low-grade', 'Diffuse astrocytoma MYB/MYBL1-altered; angiocentric glioma; PLNTY; diffuse LGG MAPK-altered', 'MYB/MYBL1 (MYB::QKI in angiocentric glioma); BRAF V600E, FGFR alterations'],
            ['Pediatric-type diffuse high-grade', 'Diffuse midline glioma H3 K27-altered; diffuse hemispheric glioma H3 G34-mutant; pediatric HGG H3/IDH-wildtype; infant-type hemispheric glioma', 'H3 K27M/EZHIP/EGFR; H3.3 G34R/V; PDGFRA/MYCN/EGFR; ALK, ROS1, NTRK1–3 or MET fusions (infant-type)'],
            ['Circumscribed astrocytic', 'Pilocytic astrocytoma; high-grade astrocytoma with piloid features; PXA; SEGA', 'KIAA1549::BRAF, NF1; methylation class; BRAF V600E + CDKN2A/B; TSC1/2'],
            ['Glioneuronal / neuronal', 'Ganglioglioma; DNT; DIG/DIA; RGNT; DLGNT', 'BRAF V600E; FGFR1; BRAF/RAF1; FGFR1 + PIK3CA; KIAA1549::BRAF + 1p loss'],
          ],
        ),
        entity({
          name: 'Pilocytic astrocytoma',
          tags: ['CNS WHO grade 1', 'Cerebellum, optic pathway, hypothalamus', 'MAPK pathway'],
          rows: [
            ['Imaging', 'Cystic cerebellar mass with an enhancing mural nodule.'],
            ['Histology', 'Biphasic compact piloid and loose microcystic tissue; Rosenthal fibers, eosinophilic granular bodies; degenerative atypia and glomeruloid vessels are allowed.'],
            ['Genetics', 'KIAA1549::BRAF (most, especially cerebellar), BRAF V600E, FGFR1, NF1 loss (optic pathway in NF1).'],
            ['Outcome', 'Excellent after complete resection; MAPK inhibitors for unresectable disease.'],
          ],
        }),
        pitfall('Diffuse midline glioma can look low grade on a small biopsy. In a midline (pons, thalamus, spinal cord) diffuse glioma, H3 K27M and H3K27me3 stains decide the grade — histology does not.'),
      ],
      ['pilocytic astrocytoma', 'BRAF', 'diffuse midline glioma', 'H3 K27M', 'DIPG', 'G34', 'ganglioglioma', 'DNT', 'infant-type hemispheric glioma'],
    ),
    section(
      'medulloblastoma',
      'Medulloblastoma',
      [
        figure('rosettes', 'Homer Wright rosettes are common in classic medulloblastoma.'),
        table(
          ['Histologic type', 'Features', 'Typical association'],
          [
            ['Classic', 'Sheets of small round cells, Homer Wright rosettes', 'All groups'],
            ['Desmoplastic/nodular', 'Reticulin-free pale nodules with neurocytic differentiation in reticulin-rich internodular zones', 'SHH'],
            ['Extensive nodularity (MBEN)', 'Expanded, elongated nodules; infants', 'SHH (often SUFU/PTCH1 germline)'],
            ['Large cell/anaplastic', 'Large nuclei, prominent nucleoli, cell wrapping, apoptosis, mitoses', 'MYC-amplified group 3; SHH TP53-mutant'],
          ],
        ),
        table(
          ['Molecular group', 'Age', 'Hallmarks', 'Outcome (relative)'],
          [
            ['WNT-activated', 'Children, adolescents', 'CTNNB1 mutation, monosomy 6; nuclear β-catenin', 'Excellent'],
            ['SHH-activated, TP53-wildtype', 'Infants and adults', 'PTCH1, SUFU, SMO; desmoplastic/MBEN', 'Good to intermediate'],
            ['SHH-activated, TP53-mutant', 'Children (5–18 y)', 'TP53 (often germline — Li–Fraumeni), chromothripsis, MYCN/GLI2 amplification, LC/A', 'Poor'],
            ['Non-WNT/non-SHH (group 3)', 'Infants/children', 'MYC amplification, i(17q); 8 provisional subgroups shared with group 4', 'Poor when MYC-amplified or metastatic'],
            ['Non-WNT/non-SHH (group 4)', 'Children', 'Most common group; i(17q), KDM6A, PRDM6', 'Intermediate'],
          ],
          'WHO CNS5 [@louis-2021]; biology [@northcott-2019].',
        ),
        keyPoint([
          'β-catenin: nuclear staining in even a minority of tumor cells indicates WNT activation; cytoplasmic staining is expected in all.',
          'GAB1+ and YAP1+ → SHH; YAP1+ GAB1− with nuclear β-catenin → WNT; both negative → non-WNT/non-SHH; p53 strong diffuse staining suggests TP53 mutation [@ellison-2011].',
        ], 'IHC surrogates'),
        pearl('WNT medulloblastoma with wild-type CTNNB1 suggests germline APC (FAP); SHH medulloblastoma in a child or adolescent warrants germline TP53 and ELP1 testing [@waszak-2020].'),
      ],
      ['medulloblastoma', 'WNT', 'SHH', 'group 3', 'group 4', 'MBEN', 'GAB1', 'YAP1', 'beta-catenin'],
    ),
    section(
      'ependymoma',
      'Ependymoma',
      [
        table(
          ['Compartment', 'Molecular type', 'Typical patient', 'Notes'],
          [
            ['Supratentorial', 'ZFTA fusion-positive (most often ZFTA::RELA)', 'Children and adults', 'L1CAM and p65 (RELA) nuclear staining as surrogates'],
            ['Supratentorial', 'YAP1 fusion-positive (YAP1::MAMLD1)', 'Infants and young children', 'Favorable'],
            ['Posterior fossa', 'Group PFA', 'Infants/young children', 'Global H3K27me3 loss with EZHIP overexpression (or H3 K27M); 1q gain adverse'],
            ['Posterior fossa', 'Group PFB', 'Adolescents/adults', 'Better prognosis'],
            ['Spinal', 'Spinal ependymoma; MYCN-amplified spinal ependymoma', 'Adults; young adults (MYCN)', 'MYCN-amplified: aggressive, disseminated'],
            ['Spinal (filum)', 'Myxopapillary ependymoma (CNS WHO grade 2)', 'Adolescents/young adults', 'Perivascular myxoid pseudopapillae'],
          ],
          'Molecular classification after Pajtler et al. [@pajtler-2015] as adopted by WHO CNS5.',
        ),
        p('Perivascular pseudorosettes are present in nearly all ependymomas; true ependymal rosettes are specific but uncommon.'),
      ],
      ['ependymoma', 'ZFTA', 'RELA', 'YAP1', 'PFA', 'PFB', 'H3K27me3', 'EZHIP', 'myxopapillary'],
    ),
    section(
      'embryonal',
      'Embryonal tumors beyond medulloblastoma',
      [
        table(
          ['Tumor', 'Age / site', 'Defining feature'],
          [
            ['Atypical teratoid/rhabdoid tumor', '< 3 years; posterior fossa or supratentorial', 'Loss of INI1 (SMARCB1) or BRG1 (SMARCA4); rhabdoid cells may be scant; germline testing'],
            ['Embryonal tumor with multilayered rosettes (ETMR)', '< 4 years', 'C19MC amplification or DICER1 alteration; LIN28A IHC; multilayered rosettes'],
            ['CNS neuroblastoma, FOXR2-activated', 'Children, cerebral hemispheres', 'FOXR2 activation (methylation class)'],
            ['CNS tumor with BCOR internal tandem duplication', 'Children, hemispheres/cerebellum', 'BCOR ITD; BCOR IHC'],
            ['Pineoblastoma', 'Children; pineal', 'DICER1, DROSHA or DGCR8 alterations; MYC/FOXR2 subgroup; RB1 (trilateral retinoblastoma)'],
          ],
        ),
        pitfall('Primitive-appearing tumor in an infant: stain INI1, BRG1 and LIN28A before calling it medulloblastoma or “embryonal tumor NOS”.'),
      ],
      ['AT/RT', 'ETMR', 'C19MC', 'LIN28A', 'pineoblastoma', 'FOXR2', 'BCOR'],
    ),
    section(
      'other',
      'Other pediatric CNS tumors',
      [
        table(
          ['Tumor', 'Key points'],
          [
            ['Choroid plexus tumors', 'Lateral ventricle in infants and children (fourth ventricle in adults); papilloma (grade 1), atypical (grade 2, mitoses), carcinoma (grade 3) — carcinoma often TP53-mutant (Li–Fraumeni)'],
            ['Adamantinomatous craniopharyngioma', 'Suprasellar; peripheral palisading, stellate reticulum, wet keratin, calcification, “machinery-oil” cysts; CTNNB1 mutation with nuclear β-catenin in whorls'],
            ['Papillary craniopharyngioma', 'Adults; BRAF V600E (separate tumor type in CNS5)'],
            ['CNS germ cell tumors', 'Pineal and suprasellar (sometimes bifocal); germinoma most common — see [Germ cell tumors](/germ-cell)'],
            ['SEGA', 'Tuberous sclerosis; near the foramen of Monro; mTOR inhibitors'],
          ],
        ),
      ],
      ['choroid plexus', 'craniopharyngioma', 'germinoma', 'SEGA'],
    ),
    section(
      'pitfalls',
      'CNS pitfalls in children',
      [
        ul(
          'External granular layer cells in an infant cerebellum are normal, not tumor.',
          'Reactive gliosis around cysts or abscesses mimics low-grade glioma; Rosenthal fibers also occur in chronic gliosis (e.g. near craniopharyngioma).',
          'Pilocytic astrocytoma may show degenerative atypia and vascular proliferation without being high grade.',
          'A smear at frozen section is often more informative than the frozen section itself for small biopsies.',
          'When histology, IHC and age disagree, send tissue for methylation profiling rather than forcing a WHO type [@capper-2018].',
        ),
      ],
      ['pitfalls', 'gliosis', 'frozen section', 'methylation'],
    ),
  ],
  refs: ['who-cns'],
}

export default content
