import type { ModuleContent } from '../types'
import { entity, keyPoint, p, pearl, section, table, ul } from '../dsl'

const content: ModuleContent = {
  objectives: [
    'Recognize the tumor types, patterns and stains that should trigger germline testing.',
    'Map the major pediatric cancer predisposition syndromes to their genes and tumors.',
    'Know the surveillance principles that a pathology report can set in motion.',
  ],
  mustKnow: [
    'About 8–10% of children and adolescents with cancer carry a pathogenic germline variant in a cancer-predisposition gene — often with no family history [@zhang-2015].',
    'Tumor types that should prompt testing regardless of family history: adrenocortical carcinoma, choroid plexus carcinoma, pleuropulmonary blastoma, rhabdoid tumors, retinoblastoma, pheochromocytoma/paraganglioma, hypodiploid ALL, SHH TP53-mutant medulloblastoma, anaplastic RMS in young children.',
    'DICER1 syndrome: pleuropulmonary blastoma, cystic nephroma, embryonal RMS of cervix/bladder, Sertoli–Leydig cell tumor, thyroid nodules, pineoblastoma, pituitary blastoma [@schultz-2018].',
    'Li–Fraumeni (TP53): adrenocortical carcinoma, choroid plexus carcinoma, osteosarcoma, rhabdomyosarcoma, brain tumors, hypodiploid ALL; whole-body MRI surveillance from childhood [@kratz-2017].',
    'Rhabdoid tumor predisposition: germline SMARCB1 (or SMARCA4); a quarter to a third of rhabdoid tumors [@foulkes-2017].',
    'Constitutional MMR deficiency: loss of an MMR protein in tumor and in normal cells, café-au-lait macules, hypermutant gliomas and early GI cancers [@tabori-2017].',
    'Overgrowth syndromes with ≥ 1% Wilms or hepatoblastoma risk receive abdominal ultrasound (and AFP for hepatoblastoma risk) surveillance in early childhood [@kalish-2017].',
  ],
  sections: [
    section(
      'principles',
      'Why the pathologist matters',
      [
        p('Many syndromes are first suspected from the tumor: a specific entity, an unusual age, bilaterality, a precursor lesion (nephrogenic rests, C-cell hyperplasia) or an immunostain lost in non-neoplastic cells. Naming the possibility in the report triggers counseling, testing of relatives and surveillance [@brodeur-2017].'),
        ul(
          'Tumor sequencing can reveal germline variants: confirm with a constitutional sample and follow consent rules.',
          'Bilateral or multifocal tumors (Wilms, retinoblastoma, pheochromocytoma) are germline until proven otherwise.',
          'Second primary tumors and radiation-field sarcomas suggest TP53, RB1 or MMR deficiency.',
        ),
      ],
      ['germline', 'genetic testing', 'predisposition'],
    ),
    section(
      'map',
      'Syndrome map',
      [
        table(
          ['Syndrome', 'Gene(s)', 'Pediatric tumors', 'Pathology clue'],
          [
            ['Li–Fraumeni', 'TP53', 'ACC, choroid plexus carcinoma, osteosarcoma, RMS (anaplastic), SHH medulloblastoma, HGG, hypodiploid ALL', 'Any ACC or CPC; anaplastic RMS < 3 years [@hettmer-2014]'],
            ['DICER1 syndrome', 'DICER1', 'PPB, cystic nephroma, anaplastic sarcoma of kidney, cervical/bladder ERMS, SLCT, thyroid nodules/carcinoma, pineoblastoma, pituitary blastoma, ciliary body medulloepithelioma, nasal chondromesenchymal hamartoma', 'Cystic lung lesion in an infant; SLCT; botryoid ERMS of cervix'],
            ['Rhabdoid tumor predisposition 1/2', 'SMARCB1 / SMARCA4', 'AT/RT, MRT; schwannomatosis (SMARCB1); SCCOHT (SMARCA4)', 'Any INI1- or BRG1-deficient tumor in a young child'],
            ['Beckwith–Wiedemann spectrum', '11p15 (IC1, IC2, UPD, CDKN1C)', 'Wilms, hepatoblastoma, neuroblastoma, RMS, ACT', 'Perilobar rests, adrenal cytomegaly, islet hyperplasia'],
            ['WT1 disorders', 'WT1', 'Wilms (stromal), gonadoblastoma', 'Intralobar rests, DSD, nephropathy'],
            ['Familial adenomatous polyposis', 'APC', 'Hepatoblastoma, WNT medulloblastoma, desmoid, cribriform–morular thyroid carcinoma', 'Hepatoblastoma; WNT-MB with wild-type CTNNB1'],
            ['Gorlin syndrome', 'PTCH1, SUFU', 'SHH medulloblastoma (desmoplastic/MBEN), BCC, keratocysts, ovarian fibroma', 'Medulloblastoma with extensive nodularity in an infant'],
            ['ELP1-associated medulloblastoma', 'ELP1', 'SHH medulloblastoma in children/adolescents', 'SHH-MB without TP53 mutation in a school-age child [@waszak-2020]'],
            ['Neurofibromatosis 1', 'NF1', 'Optic pathway pilocytic astrocytoma, plexiform neurofibroma → MPNST, JMML, GIST, pheochromocytoma, ERMS', 'Plexiform neurofibroma; café-au-lait macules'],
            ['Tuberous sclerosis complex', 'TSC1, TSC2', 'SEGA, cardiac rhabdomyoma, angiomyolipoma/PEComa, TSC-associated RCC', 'Fetal cardiac rhabdomyoma'],
            ['von Hippel–Lindau', 'VHL', 'Hemangioblastoma, pheochromocytoma, clear cell RCC, pancreatic NET', 'Pheochromocytoma in a child'],
            ['Hereditary paraganglioma', 'SDHA/B/C/D, SDHAF2, MAX, TMEM127', 'Paraganglioma, pheochromocytoma, SDH-deficient GIST and RCC', 'SDHB immunostain loss'],
            ['MEN2', 'RET', 'Medullary thyroid carcinoma, pheochromocytoma', 'C-cell hyperplasia'],
            ['Constitutional MMR deficiency', 'Biallelic MLH1/MSH2/MSH6/PMS2', 'Hypermutant HGG, colorectal cancer, T-LBL', 'MMR loss in tumor and normal cells; café-au-lait'],
            ['Hereditary retinoblastoma', 'RB1', 'Retinoblastoma (bilateral), pineoblastoma, osteosarcoma, soft tissue sarcoma', 'Bilateral or familial retinoblastoma'],
            ['Familial neuroblastoma', 'ALK, PHOX2B', 'Neuroblastoma (often multifocal)', 'PHOX2B with Hirschsprung disease or central hypoventilation'],
            ['Fanconi anemia D1/N', 'BRCA2, PALB2 (biallelic)', 'Medulloblastoma, Wilms, AML in early childhood', 'Multiple embryonal tumors'],
            ['Down syndrome', 'Trisomy 21', 'TAM, myeloid leukemia of DS, B-ALL (CRLF2), germ cell tumors', 'GATA1-mutant megakaryoblasts'],
            ['RASopathies (Noonan, Costello)', 'PTPN11, HRAS, others', 'JMML-like disorder, ERMS, neuroblastoma', 'Costello (HRAS): ERMS, neuroblastoma, bladder carcinoma'],
            ['Marrow failure / MDS predisposition', 'GATA2, SAMD9/SAMD9L, RUNX1, ETV6', 'MDS/AML with monosomy 7', 'Hypocellular MDS in a child'],
            ['Carney complex', 'PRKAR1A', 'Large-cell calcifying Sertoli cell tumor, myxomas, PPNAD, fibrolamellar-like HCC', 'Cardiac myxoma'],
          ],
        ),
      ],
      ['Li-Fraumeni', 'DICER1', 'SMARCB1', 'Beckwith-Wiedemann', 'FAP', 'Gorlin', 'NF1', 'TSC', 'VHL', 'MEN2', 'CMMRD', 'RB1', 'Fanconi'],
    ),
    section(
      'dicer1',
      'DICER1 syndrome',
      [
        entity({
          name: 'Pleuropulmonary blastoma (PPB)',
          tags: ['DICER1', 'Usually < 6 years'],
          rows: [
            ['Type I', 'Purely cystic; primitive small cells (± rhabdomyoblasts, immature cartilage) beneath benign epithelium; ~first 2 years. Type Ir (regressed) lacks the primitive cells.'],
            ['Type II', 'Cystic and solid.'],
            ['Type III', 'Purely solid: blastemal and sarcomatous (rhabdomyosarcomatous, chondrosarcomatous, anaplastic) — older toddlers, worse prognosis.'],
            ['Mechanism', 'Germline loss-of-function DICER1 variant plus a somatic RNase IIIb hotspot mutation in the tumor [@schultz-2018].'],
          ],
        }),
        pearl('A “CPAM” resected from a toddler with no prenatal history, a pneumothorax, or a family history of thyroid or kidney disease should be examined as a possible type I PPB.'),
      ],
      ['DICER1', 'pleuropulmonary blastoma', 'PPB'],
    ),
    section(
      'lfs',
      'Li–Fraumeni syndrome',
      [
        ul(
          'Germline TP53: very high lifetime cancer risk with childhood peaks of adrenocortical carcinoma, choroid plexus carcinoma, rhabdomyosarcoma, medulloblastoma (SHH) and osteosarcoma.',
          'Children with LFS are offered intensive surveillance (whole-body and brain MRI, abdominal ultrasound) from birth [@kratz-2017].',
          'Pathology triggers: adrenocortical carcinoma (any age), choroid plexus carcinoma, anaplastic RMS in a young child, SHH TP53-mutant medulloblastoma, low-hypodiploid ALL.',
        ),
      ],
      ['Li-Fraumeni', 'TP53'],
    ),
    section(
      'surveillance',
      'Surveillance at a glance',
      [
        table(
          ['Condition', 'Typical surveillance (summary)'],
          [
            ['Beckwith–Wiedemann / Wilms-predisposing conditions (≥ 1% risk)', 'Abdominal ultrasound every 3 months to ~7 years; AFP every 3 months to ~4 years where hepatoblastoma risk applies [@kalish-2017]'],
            ['Li–Fraumeni', 'Annual whole-body MRI, brain MRI, abdominal ultrasound in childhood [@kratz-2017]'],
            ['DICER1', 'Chest imaging in early childhood, thyroid and pelvic ultrasound [@schultz-2018]'],
            ['Rhabdoid predisposition, Gorlin (SUFU)', 'Brain MRI in infancy/early childhood; abdominal ultrasound for SMARCB1 [@foulkes-2017]'],
            ['CMMRD', 'Brain MRI, endoscopy, blood counts from early childhood [@tabori-2017]'],
          ],
          'Schedules evolve; this table orients the pathologist rather than prescribing care.',
        ),
        keyPoint('Write the hypothesis into the report (“features raise the possibility of germline DICER1 — genetic counseling suggested”). That one sentence is often what starts testing.'),
      ],
      ['surveillance', 'screening'],
    ),
  ],
  refs: ['brodeur-2017'],
}

export default content
