import type { ModuleContent } from '../types'
import { compare, entity, figure, keyPoint, p, pearl, pitfall, section, table, update } from '../dsl'

const content: ModuleContent = {
  objectives: [
    'Classify rhabdomyosarcoma by WHO 2026 and report the fusion status that drives risk.',
    'Recognize infantile fibrosarcoma and other kinase-fusion spindle cell tumors and how to prove them.',
    'Sort the fibroblastic/myofibroblastic, adipocytic and vascular tumors of infancy and childhood.',
    'Identify the adolescent sarcomas (synovial sarcoma, MPNST, ASPS) and their defining tests.',
  ],
  mustKnow: [
    'Rhabdomyosarcoma is the most common soft tissue sarcoma of childhood; risk depends on fusion status, site, stage and group — not just pattern [@skapek-2019].',
    'PAX3::FOXO1 or PAX7::FOXO1 defines fusion-positive RMS; fusion-negative “alveolar” tumors behave like embryonal RMS [@skapek-2013].',
    'WHO 2026 splits spindle cell/sclerosing RMS into fusion-associated spindle cell RMS (infants), MYOD1-mutant spindle cell/sclerosing RMS (aggressive) and TFCP2-rearranged RMS (bone, craniofacial) [@hornick-2026].',
    'Anaplastic RMS in a young child should prompt germline TP53 testing [@hettmer-2014].',
    'Infantile fibrosarcoma: congenital/infant spindle cell sarcoma with ETV6::NTRK3; pan-TRK IHC is an efficient screen; TRK inhibitors are highly active [@hechtman-2017; @laetsch-2018].',
    'Lipoblastoma: < 3 years, lobulated immature fat, PLAG1 rearrangement [@hibbard-2000].',
    'Infantile hemangioma is GLUT1-positive; congenital hemangiomas and vascular malformations are GLUT1-negative [@north-2000].',
    'Synovial sarcoma is defined by SS18::SSX; the fusion-specific antibody is highly sensitive and specific [@baranov-2020].',
  ],
  sections: [
    section(
      'approach',
      'Infant versus adolescent soft tissue tumors',
      [
        compare(
          { title: 'Infancy (< 2 years)', tone: 'primary', points: ['Mostly benign or intermediate: hemangioma, myofibroma, lipoblastoma, fibrous hamartoma, fibromatoses', 'Malignant: infantile fibrosarcoma and kinase-fusion tumors, fusion-associated spindle cell RMS, rhabdoid tumor', 'High cellularity and mitoses are common and often not ominous'] },
          { title: 'Adolescence', tone: 'accent', points: ['Sarcomas resemble adult disease: alveolar RMS, synovial sarcoma, Ewing and round cell sarcomas, MPNST, ASPS', 'Desmoid fibromatosis, DFSP, nodular fasciitis are common mimics', 'Fusion testing defines most diagnoses'] },
        ),
      ],
      ['soft tissue', 'infant', 'adolescent'],
    ),
    section(
      'rms',
      'Rhabdomyosarcoma',
      [
        update('WHO 2026 (6th ed.) changes: spindle cell/sclerosing RMS is split into three entries; TFCP2-rearranged RMS sits with bone tumors; ectomesenchymoma is no longer a separate entity; “variant” is replaced by “morphological pattern” throughout [@hornick-2026].'),
        table(
          ['Type (WHO 2026)', 'Who / where', 'Histology', 'Genetics', 'Behavior'],
          [
            ['Embryonal RMS (incl. botryoid, anaplastic)', 'Young children; head & neck, GU, biliary tree', 'Spindle-to-round primitive cells, myxoid zones, rhabdomyoblasts; botryoid: cambium layer', 'Fusion-negative; RAS pathway, 11p15 LOH; DICER1 (cervix/bladder botryoid); TP53 (anaplastic)', 'Generally favorable, by site and group'],
            ['Alveolar RMS', 'Adolescents; extremities, trunk, sinonasal', 'Fibrous septa with discohesive round cells; solid pattern possible; wreath-like giant cells', 'PAX3::FOXO1 (~60%), PAX7::FOXO1 (~20%), rare variants', 'Fusion-positive = unfavorable, especially PAX3 with metastases'],
            ['Fusion-associated spindle cell RMS', 'Congenital/infantile; trunk, head & neck', 'Fascicular spindle cells, low-grade appearance', 'VGLL2-, NCOA2-, CITED2-related and other fusions (e.g. SRF::NCOA2, TEAD1::NCOA2)', 'Usually favorable in infants; outcome depends on the fusion [@alaggio-2016]'],
            ['MYOD1-mutant spindle cell/sclerosing RMS', 'Adolescents/young adults; head & neck, extremities', 'Spindle and sclerosing (pseudovascular) patterns', 'MYOD1 p.L122R, often with PIK3CA', 'Aggressive; poor prognosis'],
            ['TFCP2-rearranged RMS', 'Young adults; craniofacial bones (maxilla, mandible)', 'Spindle and epithelioid cells', 'EWSR1::TFCP2 or FUS::TFCP2; often ALK expression', 'Highly aggressive'],
            ['Pleomorphic RMS', 'Older adults', 'Pleomorphic cells', 'Complex', 'Poor'],
          ],
        ),
        figure('rms-patterns'),
        entity({
          name: 'IHC and molecular work-up of RMS',
          rows: [
            ['Desmin', 'Sensitive cytoplasmic marker; also positive in many non-RMS tumors.'],
            ['Myogenin / MyoD1', 'Nuclear and specific for skeletal-muscle differentiation. Diffuse strong myogenin suggests fusion-positive RMS; ERMS is usually patchy. MYOD1-mutant RMS is MyoD1-strong, myogenin-weak.'],
            ['Fusion surrogates', 'TFAP2B (AP2β) expression is associated with FOXO1-fusion-positive tumors.'],
            ['Fusion testing', 'FOXO1 break-apart FISH or RNA NGS; required for risk assignment in current protocols [@skapek-2013].'],
          ],
        }),
        keyPoint([
          'Favorable sites: orbit, non-parameningeal head and neck, genitourinary (non-bladder/prostate), biliary tract.',
          'Unfavorable sites: parameningeal, extremity, bladder/prostate, trunk, retroperitoneum.',
        ], 'Site matters'),
        pitfall('Botryoid RMS can look like an inflammatory or fibroepithelial polyp at low power. Look for the dense subepithelial cambium layer and stain for myogenin.'),
      ],
      ['rhabdomyosarcoma', 'RMS', 'embryonal', 'alveolar', 'botryoid', 'spindle cell', 'FOXO1', 'PAX3', 'PAX7', 'MYOD1', 'TFCP2', 'VGLL2'],
    ),
    section(
      'ifs',
      'Infantile fibrosarcoma and kinase-fusion spindle cell tumors',
      [
        entity({
          name: 'Infantile fibrosarcoma',
          tags: ['Congenital to 2 years', 'Distal extremities, trunk', 'ETV6::NTRK3'],
          rows: [
            ['Presentation', 'Rapidly growing, often congenital mass; may be ulcerated and very vascular (mimics hemangioma clinically).'],
            ['Histology', 'Densely cellular fascicles or herringbone sheets of primitive spindle cells, brisk mitoses, hemorrhage, hemangiopericytoma-like vessels; lymphocytes common.'],
            ['IHC', 'Non-specific (SMA/CD34 variable); **pan-TRK** nuclear and cytoplasmic staining screens for the fusion [@hechtman-2017].'],
            ['Molecular', 'ETV6::NTRK3 in most; other kinase fusions (NTRK1/2, BRAF, RAF1, MET, RET) in “infantile fibrosarcoma–like” tumors [@davis-2018].'],
            ['Outcome', 'Overall survival > 90%; metastasis is rare. TRK inhibitors (larotrectinib, entrectinib, repotrectinib) avoid mutilating surgery in unresectable disease [@laetsch-2018].'],
          ],
        }),
        update('WHO 2026 removes “adult fibrosarcoma” (those tumors are reclassified) but keeps infantile fibrosarcoma, and broadens the NTRK-rearranged spindle cell neoplasm concept to tumors driven by other kinase alterations [@hornick-2026].'),
        pitfall('ETV6::NTRK3 is not pathognomonic: it also occurs in cellular mesoblastic nephroma, secretory carcinoma of breast and salivary gland, and some thyroid carcinomas and leukemias.'),
      ],
      ['infantile fibrosarcoma', 'NTRK', 'ETV6', 'pan-TRK', 'larotrectinib', 'kinase fusion'],
    ),
    section(
      'fibroblastic',
      'Fibroblastic and myofibroblastic tumors of childhood',
      [
        table(
          ['Tumor', 'Typical patient', 'Histology', 'Molecular / pearl'],
          [
            ['Myofibroma / myofibromatosis', 'Infants; head & neck, trunk, bone, viscera', 'Biphasic nodules: peripheral myoid cells around a central hemangiopericytoma-like primitive zone', 'PDGFRB (germline in familial myofibromatosis) [@martignetti-2013]; generalized form with visceral disease drives mortality'],
            ['Fibrous hamartoma of infancy', 'Boys < 2 years; axilla, upper arm, groin', 'Triphasic: fibroblastic trabeculae, primitive mesenchymal nests, mature fat', 'EGFR exon 20 insertion/duplication [@park-2016]'],
            ['Infantile digital fibroma', 'Fingers/toes (not thumb/hallux)', 'Fascicles with eosinophilic paranuclear inclusions (actin+)', 'Often recurs, then regresses'],
            ['Calcifying aponeurotic fibroma', 'Hands and feet of children', 'Fibroblastic with calcified chondroid nodules', 'FN1::EGF'],
            ['Lipofibromatosis', 'Distal extremities in infants', 'Fat with fibroblastic septa and lipoblast-like cells', 'Key mimic: lipofibromatosis-like neural tumor (S100+, CD34+, NTRK1-rearranged)'],
            ['Fibromatosis colli', 'Newborns; sternocleidomastoid', 'Fibrosis with entrapped atrophic muscle', 'Torticollis; self-limited'],
            ['Inflammatory myofibroblastic tumor', 'Children/young adults; lung, mesentery, bladder', 'Myofibroblasts with plasma cells and lymphocytes', 'ALK fusions in ~50–60% (also ROS1, NTRK3, PDGFRB, RET); ALK IHC; targetable [@coffin-2007]'],
            ['Epithelioid inflammatory myofibroblastic sarcoma', 'Abdomen', 'Epithelioid cells, myxoid stroma, neutrophils', 'RANBP2::ALK (nuclear membrane ALK); aggressive'],
            ['Desmoid fibromatosis', 'Adolescents', 'Long sweeping fascicles, infiltrative', 'Nuclear β-catenin; CTNNB1 or APC (FAP)'],
            ['Giant cell fibroblastoma / DFSP', 'Children (GCF) / young adults (DFSP)', 'Pseudovascular spaces with floret cells (GCF); storiform CD34+ (DFSP)', 'COL1A1::PDGFB'],
          ],
        ),
      ],
      ['myofibroma', 'fibrous hamartoma', 'IMT', 'ALK', 'desmoid', 'DFSP', 'giant cell fibroblastoma', 'digital fibroma'],
    ),
    section(
      'adipocytic',
      'Adipocytic tumors',
      [
        entity({
          name: 'Lipoblastoma / lipoblastomatosis',
          tags: ['< 3 years', 'Extremities, trunk', 'Benign'],
          rows: [
            ['Histology', 'Lobules of immature fat separated by fibrous septa; lipoblasts in myxoid stroma with plexiform vessels; maturation toward the center of lobules.'],
            ['Molecular', 'PLAG1 rearrangement (e.g. HAS2::PLAG1, COL1A2::PLAG1); PLAG1 IHC [@hibbard-2000].'],
            ['Differential', 'Myxoid liposarcoma (FUS::DDIT3) is rare before adolescence; myxoid pleomorphic liposarcoma is an aggressive tumor of children and young adults (mediastinum).'],
            ['Behavior', 'Benign; diffuse lipoblastomatosis can recur if incompletely excised.'],
          ],
        }),
      ],
      ['lipoblastoma', 'PLAG1', 'liposarcoma'],
    ),
    section(
      'vascular',
      'Vascular anomalies',
      [
        p('Use the ISSVA framework: vascular **tumors** proliferate; vascular **malformations** are errors of morphogenesis that grow with the child [@issva-2018].'),
        table(
          ['Lesion', 'Clinical course', 'Histology', 'Markers / genetics'],
          [
            ['Infantile hemangioma', 'Appears after birth, proliferates for months, involutes over years', 'Lobules of capillaries with plump endothelium; later fibrofatty', 'GLUT1+ [@north-2000]'],
            ['Congenital hemangioma (RICH, NICH, PICH)', 'Fully formed at birth; rapidly or non-involuting', 'Lobules of capillaries with large draining vessels, hemosiderin', 'GLUT1−; GNAQ/GNA11'],
            ['Kaposiform hemangioendothelioma', 'Infants; Kasabach–Merritt phenomenon (thrombocytopenic coagulopathy)', 'Infiltrating sheets of spindled endothelium, glomeruloid nests, microthrombi, lymphatic component', 'GLUT1−; D2-40/PROX1 partly +; GNA14'],
            ['Tufted angioma', 'Infants and children', '“Cannonball” capillary tufts in dermis', 'Same spectrum as KHE'],
            ['Pyogenic granuloma', 'Children; skin, mucosa', 'Lobular capillary proliferation, ulceration', 'BRAF/RAS mutations'],
            ['Capillary malformation', 'Present at birth, persists', 'Dilated dermal capillaries/venules', 'GNAQ (Sturge–Weber, port-wine stain)'],
            ['Venous / lymphatic malformations', 'Present at birth, grow with the child', 'Ectatic vessels with irregular smooth muscle; lymphatic channels (D2-40+)', 'TEK, PIK3CA (PROS)'],
            ['Arteriovenous malformation', 'Fast-flow; progressive', 'Arteries and veins with arterialized walls, nidus', 'MAP2K1, KRAS'],
          ],
        ),
        pearl('Call a vascular lesion “infantile hemangioma” only when GLUT1 is positive in the lesional endothelium; obsolete labels such as “infantile hemangioendothelioma” should be avoided.'),
      ],
      ['hemangioma', 'GLUT1', 'kaposiform hemangioendothelioma', 'Kasabach-Merritt', 'vascular malformation', 'ISSVA', 'PIK3CA'],
    ),
    section(
      'synovial',
      'Synovial sarcoma',
      [
        entity({
          name: 'Synovial sarcoma',
          tags: ['Adolescents/young adults', 'Deep soft tissue near joints', 'SS18::SSX'],
          rows: [
            ['Patterns', 'Monophasic spindle (most common), biphasic (glands), poorly differentiated (round cells); calcification and staghorn vessels.'],
            ['IHC', 'Focal keratin/EMA, TLE1, BCL2, CD99; **SS18::SSX fusion-specific and SSX C-terminal antibodies** are highly sensitive and specific [@baranov-2020]; INI1 often reduced (mosaic), not lost.'],
            ['Molecular', 'SS18::SSX1, SSX2 or SSX4 — t(X;18).'],
            ['Pitfall', 'Monophasic tumors mimic MPNST and fibrosarcoma; poorly differentiated tumors mimic Ewing sarcoma.'],
          ],
        }),
      ],
      ['synovial sarcoma', 'SS18', 'SSX', 'TLE1'],
    ),
    section(
      'other-malignant',
      'Other sarcomas that reach children',
      [
        table(
          ['Tumor', 'Clues', 'Defining test'],
          [
            ['Malignant peripheral nerve sheath tumor', 'NF1, enlarging plexiform neurofibroma; fascicular spindle cells with marbled pattern', 'Loss of H3K27me3 in many high-grade tumors; S100/SOX10 patchy'],
            ['Alveolar soft part sarcoma', 'Adolescents; in children often tongue or orbit', 'TFE3 nuclear; ASPSCR1::TFE3; PAS+ diastase-resistant crystals'],
            ['Epithelioid sarcoma', 'Distal extremity (adolescents) or proximal type', 'INI1 loss, keratin+, CD34+ (~half)'],
            ['Clear cell sarcoma', 'Tendons/aponeuroses of young adults', 'Melanocytic markers; EWSR1::ATF1 (or CREB1)'],
            ['Extrarenal rhabdoid tumor', 'Infants; any site', 'INI1 loss'],
            ['Angiomatoid fibrous histiocytoma', 'Children/young adults; subcutis', 'Blood-filled spaces, lymphoid cuff; EWSR1::CREB1 (or ATF1)'],
          ],
        ),
      ],
      ['MPNST', 'alveolar soft part sarcoma', 'epithelioid sarcoma', 'clear cell sarcoma', 'angiomatoid fibrous histiocytoma'],
    ),
  ],
  refs: ['who-stb5', 'who-peds'],
}

export default content
