/** Age-and-site differentials for pediatric masses, ordered roughly by frequency. */
export type Band = 'neonate' | 'infant' | 'young' | 'child' | 'teen'

export const bands: { id: Band; label: string; hint: string }[] = [
  { id: 'neonate', label: 'Neonate', hint: '0–1 month' },
  { id: 'infant', label: 'Infant', hint: '1–12 months' },
  { id: 'young', label: 'Toddler', hint: '1–4 years' },
  { id: 'child', label: 'Child', hint: '5–9 years' },
  { id: 'teen', label: 'Adolescent', hint: '10–19 years' },
]

export interface Dx {
  name: string
  clue: string
  link?: string
  bands: Band[]
}

export interface SiteSet {
  id: string
  label: string
  tip: string
  items: Dx[]
}

const all: Band[] = ['neonate', 'infant', 'young', 'child', 'teen']

export const ageSite: SiteSet[] = [
  {
    id: 'kidney',
    label: 'Kidney',
    tip: 'Under 3 months think CMN; 1–5 years Wilms dominates; adolescents RCC (translocation type) overtakes Wilms.',
    items: [
      { name: 'Congenital mesoblastic nephroma', clue: 'Most common renal tumor in the first 3 months; cellular type = ETV6::NTRK3, classic = EGFR ITD.', link: '/renal-tumors#cmn', bands: ['neonate', 'infant'] },
      { name: 'Wilms tumor', clue: 'Peak 2–5 y; triphasic; look for nephrogenic rests and syndromic features.', link: '/renal-tumors#wilms', bands: ['infant', 'young', 'child', 'teen'] },
      { name: 'Malignant rhabdoid tumor', clue: 'Median ~1 y; INI1 loss; brain MRI and germline SMARCB1 testing.', link: '/renal-tumors#rhabdoid', bands: ['neonate', 'infant', 'young'] },
      { name: 'Clear cell sarcoma of kidney', clue: 'Toddlers; delicate “chicken-wire” vessels, bland nuclei; BCOR ITD; bone metastases.', link: '/renal-tumors#ccsk', bands: ['infant', 'young', 'child'] },
      { name: 'Ossifying renal tumor of infancy', clue: 'Calcified mass in the calyx of an infant; benign.', bands: ['neonate', 'infant'] },
      { name: 'Cystic nephroma vs cystic partially differentiated nephroblastoma', clue: 'Multilocular cysts; pediatric cystic nephroma is DICER1-related; blastema in septa = CPDN.', link: '/renal-tumors#cystic', bands: ['infant', 'young'] },
      { name: 'MiT family translocation RCC', clue: 'Most common RCC in children/adolescents (TFE3 > TFEB); papillary/clear cells, psammoma bodies.', link: '/renal-tumors#rcc', bands: ['child', 'teen'] },
      { name: 'Renal medullary carcinoma', clue: 'Sickle cell trait/disease, adolescents; INI1 (SMARCB1) loss; highly aggressive.', link: '/renal-tumors#rcc', bands: ['teen'] },
      { name: 'Metanephric adenoma', clue: 'Tiny uniform tubules; BRAF V600E; WT1+/CD57+; benign.', bands: ['child', 'teen'] },
      { name: 'Neuroblastoma invading kidney', clue: 'Adrenal primary compressing kidney — PHOX2B settles it.', link: '/neuroblastoma', bands: ['infant', 'young'] },
    ],
  },
  {
    id: 'adrenal',
    label: 'Adrenal / retroperitoneum',
    tip: 'In infants exclude neonatal adrenal hemorrhage before calling a mass; neuroblastic tumors dominate early childhood.',
    items: [
      { name: 'Neonatal adrenal hemorrhage', clue: 'Evolves on serial ultrasound; no catecholamines.', bands: ['neonate'] },
      { name: 'Neuroblastoma', clue: 'Median age ~18 months; elevated VMA/HVA; INPC + MYCN.', link: '/neuroblastoma', bands: ['neonate', 'infant', 'young', 'child'] },
      { name: 'Ganglioneuroblastoma / ganglioneuroma', clue: 'Older children; stroma-rich; GN is benign.', link: '/neuroblastoma#inpc', bands: ['child', 'teen'] },
      { name: 'Adrenocortical tumor', clue: 'Virilization or Cushing; Wieneke criteria; TP53 germline (LFS, R337H).', link: '/gi-endocrine#adrenal', bands: ['infant', 'young', 'child', 'teen'] },
      { name: 'Pheochromocytoma / paraganglioma', clue: 'Hypertension; up to ~80% hereditary in children (VHL, SDHx, RET, NF1).', link: '/gi-endocrine#adrenal', bands: ['child', 'teen'] },
      { name: 'Teratoma (retroperitoneal)', clue: 'Calcified, fat and cystic; infants.', link: '/germ-cell', bands: ['neonate', 'infant'] },
    ],
  },
  {
    id: 'liver',
    label: 'Liver',
    tip: 'Interpret AFP against age-specific norms — it is physiologically very high in neonates.',
    items: [
      { name: 'Hepatic hemangioma (congenital or infantile)', clue: 'Focal lesions are often congenital (GLUT1−); multifocal/diffuse are infantile (GLUT1+), hypothyroidism.', link: '/liver-tumors#vascular', bands: ['neonate', 'infant'] },
      { name: 'Mesenchymal hamartoma', clue: '<2 y; large multicystic mass, loose mesenchyme with ducts; 19q13.4.', link: '/liver-tumors#mh', bands: ['infant', 'young'] },
      { name: 'Metastatic neuroblastoma (stage MS)', clue: 'Massive hepatomegaly in a young infant.', link: '/neuroblastoma#staging', bands: ['neonate', 'infant'] },
      { name: 'Hepatoblastoma', clue: '6 months–3 y; very high AFP; prematurity, BWS, FAP; nuclear β-catenin.', link: '/liver-tumors#hepatoblastoma', bands: ['infant', 'young', 'child'] },
      { name: 'Embryonal RMS of the biliary tree', clue: 'Toddler with obstructive jaundice; botryoid, cambium layer.', link: '/soft-tissue#rms', bands: ['young', 'child'] },
      { name: 'Undifferentiated embryonal sarcoma', clue: '6–10 y; cystic on imaging, solid grossly; pleomorphic cells, hyaline globules; normal AFP.', link: '/liver-tumors#ues', bands: ['child', 'teen'] },
      { name: 'Hepatocellular carcinoma', clue: 'Background disease (BSEP deficiency, tyrosinemia, HBV, post-Kasai) or de novo in adolescents.', link: '/liver-tumors#hcc', bands: ['young', 'child', 'teen'] },
      { name: 'Fibrolamellar carcinoma', clue: 'Adolescents, non-cirrhotic liver; DNAJB1::PRKACA.', link: '/liver-tumors#hcc', bands: ['teen'] },
      { name: 'Focal nodular hyperplasia / adenoma', clue: 'FNH after chemotherapy/portosystemic shunts; adenoma in GSD I or with hormones.', bands: ['child', 'teen'] },
    ],
  },
  {
    id: 'bone',
    label: 'Bone',
    tip: 'Before age 5 a destructive lesion is LCH or metastatic neuroblastoma far more often than a primary sarcoma.',
    items: [
      { name: 'Osteomyelitis', clue: 'Always in the differential of a permeative lesion; culture tissue.', bands: all },
      { name: 'Langerhans cell histiocytosis', clue: 'Skull, femur, vertebra plana; CD1a+, langerin+, BRAF V600E ~50%.', link: '/bone#lch', bands: ['infant', 'young', 'child'] },
      { name: 'Metastatic neuroblastoma', clue: 'Children <5 y with marrow and skull involvement.', link: '/neuroblastoma', bands: ['infant', 'young'] },
      { name: 'Simple (unicameral) bone cyst', clue: 'Proximal humerus/femur; “fallen fragment”.', bands: ['child', 'teen'] },
      { name: 'Non-ossifying fibroma', clue: 'Eccentric metaphyseal cortex; KRAS/FGFR1 (MAPK) mutations; leave alone.', link: '/bone#benign', bands: ['child', 'teen'] },
      { name: 'Aneurysmal bone cyst', clue: 'Blood-filled cysts, fluid levels; USP6 rearranged (primary).', link: '/bone#benign', bands: ['child', 'teen'] },
      { name: 'Osteoid osteoma / osteoblastoma', clue: 'Night pain relieved by NSAIDs (osteoid osteoma); FOS/FOSB rearranged.', link: '/bone#benign', bands: ['child', 'teen'] },
      { name: 'Osteochondroma', clue: 'Most common benign bone tumor; cartilage cap; EXT1/2 if multiple.', link: '/bone#benign', bands: ['child', 'teen'] },
      { name: 'Chondroblastoma', clue: 'Epiphysis of a skeletally immature patient; H3K36M IHC positive.', link: '/bone#benign', bands: ['teen'] },
      { name: 'Osteosarcoma', clue: 'Metaphysis around the knee in adolescents; malignant osteoid.', link: '/bone#osteosarcoma', bands: ['child', 'teen'] },
      { name: 'Ewing sarcoma', clue: 'Diaphysis/flat bones, 10–20 y; CD99/NKX2.2; FET::ETS fusion.', link: '/srbct#ewing', bands: ['child', 'teen'] },
    ],
  },
  {
    id: 'soft',
    label: 'Soft tissue',
    tip: 'Infantile soft tissue tumors are mostly benign or intermediate; adolescent tumors resemble adult sarcomas.',
    items: [
      { name: 'Infantile hemangioma', clue: 'Appears after birth, proliferates, involutes; GLUT1+.', link: '/soft-tissue#vascular', bands: ['neonate', 'infant'] },
      { name: 'Infantile fibrosarcoma / NTRK-rearranged tumors', clue: 'Congenital rapidly growing mass; ETV6::NTRK3; pan-TRK IHC.', link: '/soft-tissue#ifs', bands: ['neonate', 'infant'] },
      { name: 'Myofibroma / myofibromatosis', clue: 'Biphasic nodules; PDGFRB; visceral disease drives outcome.', link: '/soft-tissue#fibroblastic', bands: ['neonate', 'infant', 'young'] },
      { name: 'Kaposiform hemangioendothelioma', clue: 'Kasabach–Merritt phenomenon; infiltrative glomeruloid nests.', link: '/soft-tissue#vascular', bands: ['neonate', 'infant', 'young'] },
      { name: 'Fibrous hamartoma of infancy', clue: 'Axilla/upper arm in boys <2 y; triphasic; EGFR exon 20 insertions.', link: '/soft-tissue#fibroblastic', bands: ['infant', 'young'] },
      { name: 'Lipoblastoma', clue: '<3 y; lobulated immature fat; PLAG1 rearranged.', link: '/soft-tissue#adipocytic', bands: ['infant', 'young'] },
      { name: 'Embryonal rhabdomyosarcoma', clue: 'Head & neck and GU sites; fusion-negative.', link: '/soft-tissue#rms', bands: ['young', 'child'] },
      { name: 'Inflammatory myofibroblastic tumor', clue: 'Lung, mesentery, bladder; ALK rearranged in ~50–60%.', link: '/soft-tissue#fibroblastic', bands: ['young', 'child', 'teen'] },
      { name: 'Desmoid fibromatosis', clue: 'Nuclear β-catenin; CTNNB1 (or APC with FAP).', bands: ['child', 'teen'] },
      { name: 'Alveolar rhabdomyosarcoma', clue: 'Extremities/trunk in adolescents; PAX::FOXO1.', link: '/soft-tissue#rms', bands: ['child', 'teen'] },
      { name: 'Synovial sarcoma', clue: 'Deep periarticular mass in adolescents; SS18::SSX.', link: '/soft-tissue#synovial', bands: ['teen'] },
      { name: 'Extraskeletal Ewing / CIC / BCOR sarcomas', clue: 'Round cell sarcoma in adolescents; fusion testing defines them.', link: '/srbct#round-cell-sarcomas', bands: ['teen'] },
      { name: 'MPNST', clue: 'Enlarging plexiform neurofibroma in NF1; H3K27me3 loss.', bands: ['teen'] },
    ],
  },
  {
    id: 'headneck',
    label: 'Head, neck & orbit',
    tip: 'Orbital mass in a child: RMS until proven otherwise; periorbital ecchymoses suggest metastatic neuroblastoma.',
    items: [
      { name: 'Infantile hemangioma', clue: 'Most common head and neck tumor of infancy; PHACE when segmental.', bands: ['neonate', 'infant'] },
      { name: 'Retinoblastoma', clue: 'Leukocoria <5 y; Flexner–Wintersteiner rosettes; RB1 (germline if bilateral).', bands: ['neonate', 'infant', 'young'] },
      { name: 'Metastatic neuroblastoma (orbit)', clue: '“Raccoon eyes”, proptosis.', link: '/neuroblastoma', bands: ['infant', 'young'] },
      { name: 'Embryonal rhabdomyosarcoma', clue: 'Orbit and parameningeal sites; orbit has a favorable prognosis.', link: '/soft-tissue#rms', bands: ['young', 'child'] },
      { name: 'Langerhans cell histiocytosis', clue: 'Temporal bone, orbit, mastoid.', link: '/bone#lch', bands: ['infant', 'young', 'child'] },
      { name: 'Burkitt lymphoma', clue: 'Jaw mass (endemic); abdomen in sporadic cases.', link: '/heme#burkitt', bands: ['child'] },
      { name: 'Juvenile nasopharyngeal angiofibroma', clue: 'Adolescent males with epistaxis; nuclear β-catenin in stroma.', bands: ['teen'] },
      { name: 'Nasopharyngeal carcinoma', clue: 'Adolescents; EBER+; non-keratinizing.', bands: ['teen'] },
      { name: 'NUT carcinoma', clue: 'Midline, abrupt squamous differentiation; NUT IHC.', bands: ['teen'] },
      { name: 'Papillary thyroid carcinoma', clue: 'Nodal disease common; fusion-driven in younger children.', link: '/gi-endocrine#thyroid', bands: ['child', 'teen'] },
    ],
  },
  {
    id: 'mediastinum',
    label: 'Mediastinum & lung',
    tip: 'Anterior: lymphoma and germ cell tumors. Posterior: neurogenic. Cystic lung lesion in a toddler: exclude type I pleuropulmonary blastoma.',
    items: [
      { name: 'CPAM / bronchopulmonary sequestration', clue: 'Prenatal detection; large-cyst CPAM vs DICER1-related PPB.', link: '/neonatal#lung-malformations', bands: ['neonate', 'infant'] },
      { name: 'Pleuropulmonary blastoma', clue: 'Type I cystic (~<2 y), types II/III solid (2–5 y); DICER1.', link: '/syndromes#dicer1', bands: ['infant', 'young', 'child'] },
      { name: 'Neuroblastic tumor (posterior)', clue: 'Posterior mediastinum; often favorable biology.', link: '/neuroblastoma', bands: ['infant', 'young', 'child'] },
      { name: 'T-lymphoblastic lymphoma (anterior)', clue: 'Adolescent with airway compromise; TdT+, CD3+, CD99+.', link: '/heme#lymphoblastic', bands: ['child', 'teen'] },
      { name: 'Classic Hodgkin lymphoma (anterior)', clue: 'Nodular sclerosis in adolescents; CD30+, CD15+, PAX5 weak.', link: '/heme#hodgkin', bands: ['teen'] },
      { name: 'Germ cell tumor (anterior)', clue: 'Teratoma in infants; YST/mixed in adolescent males (Klinefelter).', link: '/germ-cell', bands: ['neonate', 'infant', 'teen'] },
      { name: 'Inflammatory myofibroblastic tumor', clue: 'Endobronchial or parenchymal mass; ALK.', link: '/soft-tissue#fibroblastic', bands: ['child', 'teen'] },
      { name: 'Carcinoid tumor', clue: 'Endobronchial polypoid mass in adolescents.', bands: ['teen'] },
    ],
  },
  {
    id: 'gonad',
    label: 'Testis & ovary',
    tip: 'Prepubertal germ cell tumors arise without GCNIS and are mostly teratoma or yolk sac tumor.',
    items: [
      { name: 'Juvenile granulosa cell tumor (testis)', clue: 'Most common testicular tumor in the first 6 months.', link: '/germ-cell#sex-cord', bands: ['neonate', 'infant'] },
      { name: 'Prepubertal-type teratoma / epidermoid cyst', clue: 'Benign; testis-sparing surgery.', link: '/germ-cell#testis', bands: ['infant', 'young', 'child'] },
      { name: 'Prepubertal-type yolk sac tumor', clue: 'Under 3 years; AFP (age-adjusted); no GCNIS.', link: '/germ-cell#testis', bands: ['infant', 'young'] },
      { name: 'Paratesticular rhabdomyosarcoma', clue: 'Spindle cell or embryonal; retroperitoneal nodes.', link: '/soft-tissue#rms', bands: ['young', 'child', 'teen'] },
      { name: 'Postpubertal germ cell tumors', clue: 'GCNIS-derived; mixed tumors, seminoma, embryonal carcinoma; postpubertal teratoma is malignant.', link: '/germ-cell#testis', bands: ['teen'] },
      { name: 'Ovarian mature teratoma', clue: 'Commonest ovarian neoplasm of childhood; torsion.', link: '/germ-cell#ovary', bands: ['child', 'teen'] },
      { name: 'Ovarian malignant GCT', clue: 'Dysgerminoma, YST, immature teratoma; adolescents.', link: '/germ-cell#ovary', bands: ['child', 'teen'] },
      { name: 'Juvenile granulosa / Sertoli–Leydig cell tumor', clue: 'Isosexual precocity (JGCT) or virilization (SLCT, DICER1).', link: '/germ-cell#sex-cord', bands: ['young', 'child', 'teen'] },
    ],
  },
  {
    id: 'sacrococcygeal',
    label: 'Sacrococcygeal / presacral',
    tip: 'A neonatal sacrococcygeal teratoma is usually benign; the same site after infancy (or a recurrence) is often yolk sac tumor.',
    items: [
      { name: 'Sacrococcygeal teratoma', clue: 'Most common neonatal tumor; Altman I–IV; remove the coccyx.', link: '/germ-cell#sct', bands: ['neonate', 'infant'] },
      { name: 'Yolk sac tumor (malignant SCT)', clue: 'Older infants or recurrence; AFP rise.', link: '/germ-cell#sct', bands: ['infant', 'young'] },
      { name: 'Anterior meningocele, presacral NB', clue: 'Currarino triad (MNX1); posterior mediastinal-type neuroblastic tumors.', bands: ['neonate', 'infant', 'young'] },
    ],
  },
  {
    id: 'cns',
    label: 'Brain (posterior fossa / supratentorial)',
    tip: 'Location + age + methylation profile now define most pediatric CNS tumors (WHO CNS5).',
    items: [
      { name: 'Atypical teratoid/rhabdoid tumor', clue: 'Under 3 years; INI1 (or BRG1) loss.', link: '/cns#embryonal', bands: ['neonate', 'infant', 'young'] },
      { name: 'Choroid plexus papilloma / carcinoma', clue: 'Lateral ventricle in infants; carcinoma → TP53 (LFS).', link: '/cns#other', bands: ['neonate', 'infant', 'young'] },
      { name: 'Ependymoma, posterior fossa group A', clue: 'Young children; H3 K27me3 loss, EZHIP.', link: '/cns#ependymoma', bands: ['infant', 'young'] },
      { name: 'Medulloblastoma', clue: 'Cerebellar vermis; SHH in infants and adults, WNT in older children, groups 3/4 in childhood.', link: '/cns#medulloblastoma', bands: ['infant', 'young', 'child', 'teen'] },
      { name: 'Pilocytic astrocytoma', clue: 'Cystic cerebellar mass with enhancing nodule; KIAA1549::BRAF.', link: '/cns#gliomas', bands: ['young', 'child', 'teen'] },
      { name: 'Diffuse midline glioma, H3 K27-altered', clue: 'Pons (DIPG) in mid-childhood; thalamus/spinal in older patients.', link: '/cns#gliomas', bands: ['young', 'child', 'teen'] },
      { name: 'Craniopharyngioma, adamantinomatous', clue: 'Suprasellar, calcified, “machinery oil”; CTNNB1.', link: '/cns#other', bands: ['child', 'teen'] },
      { name: 'Germinoma', clue: 'Pineal/suprasellar; adolescent males; SALL4/OCT4/KIT.', link: '/germ-cell', bands: ['teen'] },
      { name: 'Ganglioglioma / DNT', clue: 'Temporal lobe epilepsy; BRAF V600E (GG), FGFR1 (DNT).', link: '/cns#gliomas', bands: ['child', 'teen'] },
    ],
  },
]
