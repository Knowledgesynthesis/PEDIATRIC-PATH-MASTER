import type { ModuleContent } from '../types'
import { entity, figure, keyPoint, p, pearl, pitfall, section, table, tool, ul, update } from '../dsl'

const content: ModuleContent = {
  objectives: [
    'Generate an age- and site-appropriate differential for a small round blue cell tumor.',
    'Design a lineage-first IHC panel and interpret discordant results.',
    'Recognize Ewing sarcoma and separate it from CIC-, BCOR-, NFATC2- and PATZ1-rearranged sarcomas.',
    'Identify DSRCT and the lymphoma and rhabdoid mimics that change management completely.',
  ],
  mustKnow: [
    '“Small round blue cell tumor” is a differential, not a diagnosis. Age, site and one or two morphologic clues usually cut it to three entities.',
    'CD99 is sensitive but not specific: lymphoblastic lymphoma, synovial sarcoma, mesenchymal chondrosarcoma, rhabdomyosarcoma and others express it.',
    'NKX2.2 is positive in ~93% of Ewing sarcomas but also in mesenchymal chondrosarcoma and olfactory neuroblastoma [@hung-2016].',
    'Lymphoblastic lymphoma can be CD45-weak/negative and CD99-positive — TdT is the tiebreaker.',
    'Ewing sarcoma is defined by a FET::ETS fusion (EWSR1::FLI1 ~85%, EWSR1::ERG ~10%). An EWSR1 break-apart alone is not specific.',
    'CIC-rearranged sarcoma: patchy CD99, nuclear WT1, ETV4/DUX4; markedly worse outcome than Ewing [@antonescu-2017].',
    'WHO 2026 splits “round cell sarcoma with EWSR1–non-ETS fusion” into **NFATC2-rearranged** and **PATZ1-rearranged** sarcoma [@hornick-2026].',
    'DSRCT: keratin + dot-like desmin + WT1 (C-terminal antibody) in a young man with peritoneal masses; EWSR1::WT1 [@gerald-1998].',
    'Stain INI1 in any poorly differentiated tumor of an infant: rhabdoid tumors can be small-cell–predominant.',
  ],
  sections: [
    section(
      'approach',
      'Thinking about small round blue cells',
      [
        table(
          ['Clue', 'Points to'],
          [
            ['Homer Wright rosettes with neuropil', 'Neuroblastoma (or medulloblastoma/pineoblastoma by site)'],
            ['Blastema with tubules and stroma (triphasic)', 'Wilms tumor'],
            ['Strap cells, eosinophilic cytoplasm, myxoid zones', 'Embryonal rhabdomyosarcoma'],
            ['Fibrous septa with discohesive cells', 'Alveolar rhabdomyosarcoma'],
            ['Uniform cells with clear, glycogen-rich cytoplasm', 'Ewing sarcoma'],
            ['Nests in dense desmoplastic stroma', 'DSRCT'],
            ['Starry sky, squared-off nuclei, very high mitotic rate', 'Burkitt lymphoma'],
            ['Fine “dusty” chromatin, convoluted nuclei, single-file infiltration', 'Lymphoblastic lymphoma'],
            ['Eccentric nuclei, prominent nucleoli, hyaline cytoplasmic inclusions', 'Rhabdoid tumor'],
            ['Islands of hyaline cartilage, staghorn vessels', 'Mesenchymal chondrosarcoma'],
            ['Lace-like osteoid between small cells', 'Small cell osteosarcoma'],
          ],
        ),
        figure('rosettes'),
      ],
      ['differential', 'rosette', 'morphology'],
    ),
    section(
      'panel',
      'Panel logic',
      [
        p('Start with markers that assign lineage, then add the specific stains that separate the leading candidates. The solver below applies typical profiles to your results and suggests the most informative next stain.'),
        tool('srbct-solver'),
        table(
          ['Marker', 'Ewing', 'Neuroblastoma', 'Wilms', 'RMS', 'LBL', 'DSRCT', 'Rhabdoid'],
          [
            ['CD99 (membranous)', '+ diffuse', '−', '±', '±', '+', '±', '±'],
            ['NKX2.2', '+', '−', '−', '−', '−', '−', '−'],
            ['PHOX2B', '−', '+', '−', '−', '−', '−', '−'],
            ['Synaptophysin', '±', '+', '−', '± (ARMS)', '−', '±', '±'],
            ['WT1 (N-terminal)', '−', '−', '+', '− (cytoplasmic only)', '−', '−', '±'],
            ['WT1 (C-terminal)', '−', '−', '+', '−', '−', '+', '−'],
            ['Desmin', '−', '−', '±', '+', '−', '+ dot-like', '±'],
            ['Myogenin/MyoD1', '−', '−', '± (stroma)', '+', '−', '−', '−'],
            ['Keratin', '±', '−', '± (epithelium)', '± (ARMS)', '−', '+', '+'],
            ['CD45 / TdT', '− / −', '− / −', '− / −', '− / −', '± / +', '− / −', '− / −'],
            ['INI1', 'retained', 'retained', 'retained', 'retained', 'retained', 'retained', '**lost**'],
          ],
          '+ usually positive; ± variable; − usually negative. Profiles summarize WHO classifications and the cited series.',
        ),
        pitfall([
          'Entrapped or regenerating skeletal muscle is myogenin-positive — check that positive nuclei are tumor cells.',
          'FLI1 stains lymphoblasts and vascular tumors as well as Ewing sarcoma.',
          'Alveolar RMS frequently expresses keratin and neuroendocrine markers.',
          'WT1 results depend on the clone: DSRCT is negative with N-terminal and positive with C-terminal antibodies.',
        ], 'Classic panel traps'),
      ],
      ['IHC panel', 'CD99', 'NKX2.2', 'PHOX2B', 'WT1', 'TdT', 'INI1'],
    ),
    section(
      'ewing',
      'Ewing sarcoma',
      [
        entity({
          name: 'Ewing sarcoma',
          tags: ['10–20 years', 'Bone > soft tissue', 'FET::ETS fusion'],
          rows: [
            ['Site', 'Diaphysis/metadiaphysis of long bones, pelvis, ribs; extraskeletal in ~15–20%.'],
            ['Morphology', 'Sheets of uniform round cells with fine chromatin and scant clear (glycogen-rich, PAS+, diastase-sensitive) cytoplasm; atypical/large-cell variants exist.'],
            ['IHC', 'Strong diffuse membranous CD99; nuclear NKX2.2; FLI1 or ERG matching the partner; keratin in a minority.'],
            ['Molecular', 'EWSR1::FLI1 (~85%), EWSR1::ERG (~10%), rarer EWSR1::ETV1/ETV4/FEV and FUS::ERG/FEV [@grunewald-2018].'],
            ['Prognosis', 'Metastasis at diagnosis is the strongest adverse factor; histologic response to chemotherapy is reported on the resection.'],
            ['Variant to know', '**Adamantinoma-like Ewing sarcoma** (head and neck): basaloid nests, keratin and p40-positive — easily mistaken for carcinoma.'],
          ],
        }),
        keyPoint('Confirm with RNA-based NGS or RT-PCR showing a FET::ETS fusion. If only break-apart FISH is available, interpret it in light of morphology and IHC [@hung-2016].'),
      ],
      ['Ewing sarcoma', 'EWSR1', 'FLI1', 'CD99', 'NKX2.2'],
    ),
    section(
      'round-cell-sarcomas',
      'The other round cell sarcomas',
      [
        update('WHO 2026 (6th edition) renames the chapter for undifferentiated spindle and small round cell sarcomas and splits the former “round cell sarcoma with EWSR1–non-ETS fusions” into NFATC2-rearranged sarcoma and PATZ1-rearranged sarcoma. For sarcomas with BCOR alteration, molecular confirmation is an essential criterion [@hornick-2026].'),
        table(
          ['Entity', 'Who / where', 'Morphology', 'IHC', 'Molecular', 'Behavior'],
          [
            ['CIC-rearranged sarcoma', 'Young adults and adolescents; deep soft tissue of trunk/limbs', 'Lobulated sheets, mild pleomorphism, focal spindling, myxoid stroma, necrosis', 'CD99 patchy; WT1 (nuclear), ETV4, DUX4 positive; NKX2.2 negative', 'CIC::DUX4 (most), CIC::FOXO4, CIC::NUTM1', 'Aggressive; 5-year survival ~40% [@antonescu-2017]'],
            ['Sarcoma with BCOR alteration', 'BCOR::CCNB3: adolescent males, bone (pelvis, lower limb); BCOR ITD: infants', 'Round to spindle cells, delicate capillaries, myxoid areas', 'BCOR, SATB2, cyclin D1, TLE1 positive; CD99 variable', 'BCOR::CCNB3, BCOR ITD, YWHAE::NUTM2 (molecular confirmation essential)', 'BCOR::CCNB3 behaves similarly to Ewing [@kao-2018]'],
            ['NFATC2-rearranged sarcoma', 'Young adult men; long-bone metaphysis/diaphysis', 'Cords and nests in myxohyaline stroma', 'CD99 and NKX2.2 often positive; PAX7, aggrecan', 'EWSR1::NFATC2 or FUS::NFATC2 (often amplified fusion)', 'Responds poorly to Ewing-type chemotherapy'],
            ['PATZ1-rearranged sarcoma', 'Wide age range; chest wall, abdomen, CNS', 'Round to spindle cells, fibrous stroma', 'Polyphenotypic: desmin/MyoD1 with S100, SOX10, GFAP; CD34', 'EWSR1::PATZ1 (intrachromosomal; FISH may miss it)', 'Variable'],
          ],
        ),
        pitfall('Several of these fusions are intrachromosomal or have cryptic partners (CIC::DUX4, EWSR1::PATZ1) and can be missed by FISH. Use an RNA fusion panel or methylation profiling when morphology and IHC say “not quite Ewing”.'),
      ],
      ['CIC', 'DUX4', 'BCOR', 'CCNB3', 'NFATC2', 'PATZ1', 'undifferentiated round cell sarcoma'],
    ),
    section(
      'dsrct',
      'Desmoplastic small round cell tumor',
      [
        entity({
          name: 'Desmoplastic small round cell tumor (DSRCT)',
          tags: ['Adolescent and young adult males', 'Peritoneum', 'EWSR1::WT1'],
          rows: [
            ['Presentation', 'Multiple serosal masses in the abdomen/pelvis, often with a dominant mass; rarely other sites.'],
            ['Morphology', 'Sharply outlined nests and cords of small round cells in abundant desmoplastic stroma; central necrosis in nests.'],
            ['IHC', 'Keratin and EMA +, desmin with dot-like paranuclear pattern, WT1 C-terminal + (N-terminal −), NSE/synaptophysin variable, CD99 in some.'],
            ['Molecular', 'EWSR1::WT1, t(11;22)(p13;q12): the fusion keeps the WT1 C-terminal zinc fingers [@gerald-1998].'],
            ['Outcome', 'Poor despite multimodal therapy.'],
          ],
        }),
      ],
      ['DSRCT', 'desmoplastic', 'EWSR1::WT1'],
    ),
    section(
      'mimics',
      'Hematolymphoid, rhabdoid and site-specific mimics',
      [
        table(
          ['Mimic', 'Clue', 'Decisive test'],
          [
            ['Lymphoblastic lymphoma/leukemia', 'Mediastinal or nodal mass; single-file infiltration; CD99+, CD45 weak/negative', 'TdT, CD34, CD3/CD79a/PAX5; flow cytometry — see [Hematopathology](/heme#lymphoblastic)'],
            ['Burkitt lymphoma', 'Ileocecal mass; starry sky; Ki-67 ≈100%', 'CD20, CD10, BCL6, BCL2−, MYC rearrangement'],
            ['Myeloid sarcoma', 'Orbit, skin, gums; eosinophilic myelocytes', 'MPO, lysozyme, CD117, CD43'],
            ['Rhabdoid tumor', 'Infant; may be small-cell predominant', 'Loss of INI1 (or BRG1) — see [Renal tumors](/renal-tumors#rhabdoid)'],
            ['Mesenchymal chondrosarcoma', 'Bone/jaw; cartilage islands', 'SOX9+; HEY1::NCOA2'],
            ['Poorly differentiated synovial sarcoma', 'Adolescent limb; focal keratin/EMA', 'SS18::SSX fusion-specific IHC or fusion testing [@baranov-2020]'],
            ['Olfactory neuroblastoma', 'Nasal cavity, cribriform plate', 'S100+ sustentacular cells; keratin weak; NKX2.2 often +'],
            ['Retinoblastoma / medulloblastoma', 'Eye / posterior fossa', 'Site; RB1; medulloblastoma molecular groups'],
          ],
        ),
        pearl('When the morphology is primitive and the patient is an infant, add INI1 and PHOX2B to the first panel — they settle two of the most consequential differentials.'),
      ],
      ['lymphoblastic lymphoma', 'Burkitt', 'myeloid sarcoma', 'rhabdoid', 'synovial sarcoma'],
    ),
    section(
      'molecular',
      'Molecular confirmation',
      [
        ul(
          '**RNA-based NGS (anchored multiplex PCR)** detects known and novel partners — first choice when tissue allows.',
          '**FISH break-apart** (EWSR1, FUS, FOXO1, CIC, BCOR): rapid, works on touch preps; shows rearrangement but not the partner.',
          '**RT-PCR** for specific transcripts (EWSR1::FLI1 types, PAX3/7::FOXO1): fast and sensitive but only for targeted fusions.',
          '**Methylation profiling**: separates Ewing, CIC- and BCOR-sarcomas and others when fusion testing fails.',
        ),
        p('A full fusion reference table lives in the [IHC & molecular toolkit](/ihc-molecular#fusions).'),
      ],
      ['RNA sequencing', 'FISH', 'RT-PCR', 'fusion'],
    ),
  ],
  refs: ['who-peds', 'who-stb5', 'yoshida-2012'],
}

export default content
