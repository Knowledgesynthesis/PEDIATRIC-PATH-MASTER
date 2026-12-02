import type { ModuleContent } from '../types'
import { compare, p, section } from '../dsl'

const trap = (title: string, wrong: string[], right: string[]) =>
  compare({ title: `Trap: ${title}`, tone: 'bad', points: wrong }, { title: 'Fix', tone: 'good', points: right })

const content: ModuleContent = {
  objectives: [
    'Recall the recurrent pediatric sign-out errors and the single step that prevents each.',
    'Build habits — age check, INI1 in infants, fusion confirmation, adequacy statement — that catch them automatically.',
  ],
  mustKnow: [
    'Check the age before the morphology: immature tissue is not cancer.',
    'CD99 is never enough for Ewing sarcoma; TdT excludes lymphoblastic lymphoma.',
    'Stain INI1 in every primitive tumor of an infant.',
    'A negative or inadequate biopsy must say why it is inadequate (level, depth, sampling).',
    'Interpret AFP, cellularity and organ weights against age-specific references.',
    'When histology and a stain disagree, the right move is another test — not a forced diagnosis.',
  ],
  sections: [
    section(
      'immaturity',
      'Developmental mimics',
      [
        trap('Calling immature tissue neoplastic', ['Nephrogenic zone read as Wilms tumor or rest', 'External granular layer read as medulloblastoma', 'Thymus read as T-lymphoblastic lymphoma', 'Infant OCT4+ gonocytes read as GCNIS'], ['Compare with expected maturity for (corrected) age', 'Look for orderly maturation and normal architecture (keratin network in thymus)', 'See [Developmental histology](/development#mimics)']),
        trap('Over-reading physiologic AFP', ['Raised AFP in a 2-month-old taken as proof of hepatoblastoma or yolk sac tumor'], ['Use age-specific AFP reference ranges [@blohm-1998]', 'Follow the trend rather than a single value']),
      ],
      ['immature', 'AFP', 'thymus', 'external granular layer'],
    ),
    section(
      'round-cells',
      'Small round cell traps',
      [
        trap('“CD99-positive = Ewing”', ['Lymphoblastic lymphoma (CD99+, CD45 weak/negative) treated as sarcoma', 'Mesenchymal chondrosarcoma or synovial sarcoma missed'], ['Add TdT, CD34 and lineage markers', 'Confirm a FET::ETS fusion by RNA NGS/RT-PCR [@hung-2016]']),
        trap('Myogenin positivity taken at face value', ['Entrapped regenerating skeletal muscle in a Ewing sarcoma or lymphoma called RMS', 'Myogenic stroma of Wilms tumor called RMS'], ['Confirm that the positive nuclei belong to tumor cells', 'Correlate with site and triphasic morphology']),
        trap('Wrong WT1 antibody', ['DSRCT called WT1-negative with an N-terminal clone'], ['Use a C-terminal WT1 antibody when DSRCT is in the differential']),
        trap('No INI1 stain in an infant', ['Small-cell–predominant rhabdoid tumor called neuroblastoma, Ewing or “undifferentiated sarcoma”', 'SCU hepatoblastoma not tested'], ['INI1 (and BRG1) on every primitive tumor under ~3 years', 'Germline SMARCB1 testing when lost']),
        trap('EWSR1 break-apart = Ewing', ['DSRCT, clear cell sarcoma, AFH, myoepithelial tumors, NFATC2/PATZ1 sarcomas mislabeled'], ['Identify the partner (RNA NGS) and integrate with IHC [@hornick-2026]']),
      ],
      ['CD99', 'myogenin', 'WT1', 'INI1', 'EWSR1'],
    ),
    section(
      'neuroblastic-renal-liver',
      'Neuroblastic, renal and liver traps',
      [
        trap('Assigning INPC to treated tumor', ['Post-chemotherapy maturation graded as differentiating or ganglioneuroma'], ['INPC applies to pre-treatment tissue only; report viable tumor and maturation after therapy [@shimada-1999]']),
        trap('Undersampled ganglioneuroblastoma nodular', ['Hemorrhagic nodule missed; tumor signed out as ganglioneuroma'], ['Sample every grossly distinct nodule']),
        trap('Rest vs Wilms on needle biopsy', ['Hyperplastic nephrogenic rest diagnosed as Wilms (or vice versa) on a core'], ['State that the distinction needs the interface (pseudocapsule) and imaging correlation [@beckwith-1990]']),
        trap('Missing anaplasia', ['Focal anaplasia overlooked in a large tumor; diffuse vs focal misassigned'], ['Apply all three criteria; map location relative to the capsule and vessels [@faria-1996]']),
        trap('Hepatoblastoma in an older child', ['HCC-like tumor in a 9-year-old called hepatoblastoma'], ['Consider hepatocellular neoplasm NOS; age ≥ 8 years is itself a CHIC risk factor [@meyers-2017]']),
      ],
      ['INPC', 'ganglioneuroblastoma', 'nephrogenic rest', 'anaplasia', 'hepatoblastoma'],
    ),
    section(
      'soft-bone',
      'Soft tissue and bone traps',
      [
        trap('Botryoid RMS called a polyp', ['Polypoid vaginal/bladder lesion signed out as inflammatory or fibroepithelial polyp'], ['Look for the cambium layer; myogenin']),
        trap('Infant spindle cell tumors lumped together', ['Infantile fibrosarcoma, fusion-associated spindle cell RMS and myofibroma confused'], ['Desmin/myogenin (RMS), pan-TRK (IFS), zonation and PDGFRB (myofibroma)', 'Fusion testing [@davis-2018]']),
        trap('Callus called osteosarcoma', ['Brisk osteoblasts and cartilage in a healing fracture over-called'], ['Zonation and maturation; imaging shows a fracture']),
        trap('Telangiectatic OS called ABC', ['Blood-filled cystic lesion with “septa” labeled ABC'], ['Atypia and atypical mitoses in septa; malignant osteoid; USP6 status']),
      ],
      ['botryoid', 'infantile fibrosarcoma', 'callus', 'telangiectatic osteosarcoma'],
    ),
    section(
      'gi-perinatal',
      'GI, liver and perinatal traps',
      [
        trap('Hirschsprung biopsy too low or too shallow', ['Absent ganglion cells in the physiologic hypoganglionic zone called aganglionosis', 'Mucosa-only biopsy called negative'], ['Biopsy ≥ 2 cm above the dentate line with adequate submucosa; calretinin [@kyrklund-2020]']),
        trap('Total colonic aganglionosis missed', ['Absence of hypertrophic nerves taken as reassurance'], ['Hypertrophic nerves are often absent in TCA — rely on ganglion cells and calretinin']),
        trap('Early biliary atresia biopsy called neonatal hepatitis', ['A biopsy taken in the first weeks lacks classic features'], ['Weigh bile plugs, ductular reaction, portal edema; recommend repeat biopsy or cholangiography if doubt remains [@russo-2016]']),
        trap('Pediatric UC reclassified as Crohn', ['Rectal sparing or a cecal patch taken as evidence of Crohn disease'], ['Apply revised Porto criteria [@levine-2014]']),
        trap('EoE dismissed after PPI response', ['Esophageal eosinophilia that responds to PPI labeled reflux'], ['PPI-responsive eosinophilia is part of EoE (AGREE 2018) [@dellon-2018]']),
        trap('Postmortem change read as FVM', ['Diffuse villous karyorrhexis/avascular villi after fetal death called fetal vascular malperfusion'], ['Interpret FVM in stillbirth only if segmental or older than the death [@khong-2016]']),
        trap('Lung flotation test used to prove live birth', ['Floating lungs taken as proof of respiration'], ['Putrefaction and resuscitation make lungs float — do not rely on the test']),
      ],
      ['Hirschsprung', 'biliary atresia', 'UC', 'EoE', 'FVM', 'flotation'],
    ),
    section(
      'heme-other',
      'Hematopathology and endocrine traps',
      [
        trap('Hematogones called residual leukemia', ['Abundant CD10+/TdT+ B-cell precursors after therapy or in an infant marrow read as MRD'], ['Flow cytometry maturation continuum; compare with diagnostic immunophenotype']),
        trap('Pediatric-type follicular lymphoma vs reactive hyperplasia', ['Florid reactive follicles over-called, or a true lymphoma dismissed'], ['Architecture effacement, blastoid cells, clonality, BCL2 rearrangement absent']),
        trap('Weiss score applied to a child’s adrenal tumor', ['High Weiss score taken as carcinoma'], ['Use Wieneke criteria; test for germline TP53 [@wieneke-2003]']),
        trap('Medulloblastoma grouped on β-catenin alone', ['Patchy nuclear β-catenin ignored; or cytoplasmic staining over-read'], ['Combine β-catenin, YAP1, GAB1, p53 and molecular confirmation [@ellison-2011]']),
      ],
      ['hematogones', 'follicular lymphoma', 'adrenal', 'medulloblastoma'],
    ),
    section('habits', 'Habits that prevent most errors', [
      p('Before signing out a pediatric case, run the same checklist: Is the tissue mature for age? Does the age and site fit the diagnosis? Have I stained INI1 (infants) and the confirmatory marker? Is the defining molecular test sent? Does the report contain every risk element? Is a germline syndrome possible?'),
    ]),
  ],
}

export default content
