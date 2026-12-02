import type { ModuleContent } from '../types'
import { compare, danger, defs, entity, figure, keyPoint, p, pearl, pitfall, section, table, ul } from '../dsl'

const content: ModuleContent = {
  objectives: [
    'Diagnose Wilms tumor and report anaplasia, stage elements and risk biomarkers.',
    'Distinguish nephrogenic rests and nephroblastomatosis from Wilms tumor.',
    'Recognize CMN, CCSK, rhabdoid tumor, cystic tumors and pediatric renal cell carcinomas — and their defining genetics.',
  ],
  mustKnow: [
    'Wilms tumor is ~90% of pediatric renal tumors; peak 2–5 years; ~5–7% bilateral.',
    'Anaplasia = all three: multipolar polyploid mitoses, nuclear enlargement ≥ 3× neighboring nuclei, and hyperchromasia. Focal vs diffuse follows strict location rules [@faria-1996].',
    'In COG (upfront surgery) favorable-histology tumors, LOH of 1p and 16q and 1q gain are adverse markers used for risk [@grundy-2005; @gratias-2016].',
    'After SIOP pre-operative chemotherapy, blastemal-type tumors (> 66% viable blastema) and diffuse anaplasia are high risk; completely necrotic tumors are low risk [@vujanic-2002; @vujanic-2018].',
    'Perilobar rests: sharp, peripheral, overgrowth syndromes (11p15). Intralobar rests: irregular, deep, WT1-related syndromes, higher Wilms risk [@beckwith-1990].',
    'CMN (first 3 months): cellular type = ETV6::NTRK3, classic type = EGFR internal tandem duplication [@wegert-2018].',
    'Clear cell sarcoma of kidney: BCOR internal tandem duplication in most; metastasizes to bone [@ueno-2015].',
    'Malignant rhabdoid tumor: INI1 (SMARCB1) loss, median age ~1 year; test for germline SMARCB1 and image the brain.',
    'Most pediatric RCCs are MiT family translocation carcinomas (TFE3, TFEB); renal medullary carcinoma occurs with sickle cell trait and lacks INI1 [@argani-2005; @calderaro-2012].',
  ],
  sections: [
    section(
      'overview',
      'The pediatric renal tumor landscape',
      [
        table(
          ['Tumor', 'Typical age', 'One-line clue'],
          [
            ['Congenital mesoblastic nephroma', '0–3 months', 'Spindle cell tumor of the neonate'],
            ['Wilms tumor', '2–5 years', 'Triphasic: blastema, epithelium, stroma'],
            ['Malignant rhabdoid tumor', '< 2 years (median ~1)', 'Sheets of rhabdoid cells, INI1 loss'],
            ['Clear cell sarcoma of kidney', '1–4 years', 'Bland cells, chicken-wire vessels, bone metastases'],
            ['Cystic nephroma / CPDN', 'Infancy–early childhood', 'Multilocular cyst; blastema in septa = CPDN'],
            ['Ossifying renal tumor of infancy', 'Infancy', 'Calcified mass in a calyx'],
            ['Translocation RCC', 'School age–adolescence', 'Papillary/clear cells, TFE3/TFEB'],
            ['Renal medullary carcinoma', 'Adolescents/young adults', 'Sickle cell trait, INI1 loss'],
          ],
        ),
      ],
      ['renal tumor', 'kidney', 'differential'],
    ),
    section(
      'wilms',
      'Wilms tumor (nephroblastoma)',
      [
        figure('wilms-triphasic'),
        entity({
          name: 'Wilms tumor',
          aka: 'Nephroblastoma',
          tags: ['2–5 years', 'Unilateral mass', 'WT1+ blastema'],
          rows: [
            ['Gross', 'Well-circumscribed, soft, tan-grey with a pseudocapsule; hemorrhage and cysts; “claw” of compressed kidney.'],
            ['Histology', 'Blastemal, epithelial and stromal components in any proportion; stroma may contain skeletal muscle, cartilage, fat or bone.'],
            ['IHC', 'WT1 nuclear (blastema, epithelium), PAX8/PAX2 (epithelium), CD56; keratin in epithelium.'],
            ['Genetics', '11p15 imprinting changes, WT1, CTNNB1, AMER1 (WTX), microRNA-processing genes (DROSHA, DICER1, DGCR8), SIX1/2; TP53 in anaplasia.'],
            ['Prognosis', 'Survival ~90% overall; stage, anaplasia, tumor weight/age, response, LOH 1p/16q and 1q gain drive therapy.'],
          ],
        }),
        keyPoint([
          'Criteria (all required): multipolar polyploid mitotic figures; nuclear enlargement ≥ 3× adjacent nuclei; hyperchromasia of the enlarged nuclei.',
          '**Focal**: one or a few sharply circumscribed foci within the primary tumor, without “nuclear unrest” elsewhere.',
          '**Diffuse**: anaplasia outside the tumor capsule, in vessels or metastases, in a random biopsy, in more than one region beyond focal limits, or poorly circumscribed foci [@faria-1996].',
        ], 'Anaplasia'),
        table(
          ['COG stage', 'Key pathology elements'],
          [
            ['I', 'Confined to kidney, completely resected; capsule intact; no renal sinus vessel invasion; no prior biopsy or rupture; margins negative'],
            ['II', 'Extends beyond the kidney (capsule penetration, renal sinus vessel/soft tissue invasion) but completely resected, margins negative'],
            ['III', 'Residual tumor in abdomen: positive abdominal/pelvic nodes, positive margins, peritoneal implants, tumor spill or rupture, biopsy before resection, piecemeal excision'],
            ['IV', 'Hematogenous metastases (lung, liver, bone, brain) or nodes beyond the abdomen/pelvis'],
            ['V', 'Bilateral renal involvement at diagnosis (each side staged separately)'],
          ],
          'Sample the renal sinus generously — it is the commonest route of extrarenal spread [@cap].',
        ),
        table(
          ['SIOP post-chemotherapy risk group', 'Histologic types'],
          [
            ['Low risk', 'Completely necrotic nephroblastoma; cystic partially differentiated nephroblastoma'],
            ['Intermediate risk', 'Regressive (> 66% therapy-induced change), mixed, epithelial, stromal types; focal anaplasia'],
            ['High risk', 'Blastemal type (> 66% viable blastema); diffuse anaplasia'],
          ],
          'SIOP working classification as used in UMBRELLA [@vujanic-2002; @vujanic-2018].',
        ),
      ],
      ['Wilms', 'nephroblastoma', 'anaplasia', 'staging', 'SIOP', 'COG', 'blastemal', '1q gain', 'LOH 1p 16q'],
    ),
    section(
      'rests',
      'Nephrogenic rests and nephroblastomatosis',
      [
        figure('nephrogenic-rests'),
        compare(
          { title: 'Hyperplastic rest / nephroblastomatosis', tone: 'neutral', points: ['No fibrous pseudocapsule', 'Blends with or follows the contour of the kidney', 'Diffuse hyperplastic perilobar nephroblastomatosis forms a thick rind around an enlarged kidney', 'Usually multiple and bilateral'] },
          { title: 'Wilms tumor', tone: 'bad', points: ['Spherical expansile mass', 'Fibrous pseudocapsule', 'Compresses and displaces the kidney', 'Often heterogeneous with hemorrhage and necrosis'] },
        ),
        pitfall('A needle biopsy cannot separate a hyperplastic rest from Wilms tumor — both are blastemal/tubular. The interface (pseudocapsule) is only seen on resection, so correlate with imaging and say so in the report.'),
      ],
      ['nephrogenic rest', 'nephroblastomatosis', 'PLNR', 'ILNR', 'DHPLN'],
    ),
    section(
      'syndromes',
      'Syndromes and surveillance',
      [
        table(
          ['Syndrome', 'Gene/locus', 'Rest type', 'Other features'],
          [
            ['WAGR', '11p13 deletion (WT1 + PAX6)', 'Intralobar', 'Aniridia, genitourinary anomalies, developmental delay'],
            ['Denys–Drash', 'WT1 missense (zinc-finger)', 'Intralobar', 'Diffuse mesangial sclerosis, 46,XY DSD'],
            ['Frasier', 'WT1 intron 9 splice (KTS)', '—', 'FSGS, 46,XY DSD, gonadoblastoma (Wilms uncommon)'],
            ['Beckwith–Wiedemann spectrum', '11p15 (IC1 gain of methylation, paternal UPD11, IC2 loss, CDKN1C)', 'Perilobar', 'Macroglossia, omphalocele, lateralized overgrowth; risk varies by molecular subtype'],
            ['Perlman', 'DIS3L2', 'Perilobar', 'Overgrowth, high perinatal mortality'],
            ['Trisomy 18', '—', 'Perilobar', 'Also predisposes to hepatoblastoma'],
            ['DICER1 syndrome', 'DICER1', '—', 'Cystic nephroma, anaplastic sarcoma of kidney, pleuropulmonary blastoma'],
            ['Fanconi anemia D1/N', 'BRCA2, PALB2 (biallelic)', '—', 'Wilms, medulloblastoma, AML in early childhood'],
          ],
        ),
        pearl('Children with a predisposition conferring ≥ 1% Wilms risk are offered renal ultrasound every 3 months, typically until about 7 years of age [@kalish-2017].'),
      ],
      ['WAGR', 'Denys-Drash', 'Frasier', 'Beckwith-Wiedemann', 'Perlman', 'surveillance'],
    ),
    section(
      'cmn',
      'Congenital mesoblastic nephroma',
      [
        entity({
          name: 'Congenital mesoblastic nephroma (CMN)',
          tags: ['First 3 months', 'Most common renal tumor of early infancy', 'Excellent prognosis'],
          rows: [
            ['Classic', 'Fascicles of bland myofibroblasts infiltrating renal parenchyma and perirenal fat (fibromatosis-like); EGFR kinase-domain internal tandem duplication in most [@wegert-2018].'],
            ['Cellular', 'Sheets of plump, mitotically active cells with pushing borders, hemorrhage and necrosis; **ETV6::NTRK3** — the same fusion as infantile fibrosarcoma.'],
            ['Mixed', 'Both patterns.'],
            ['Management', 'Complete nephrectomy is usually curative; positive margins raise recurrence risk (mainly cellular type). Unresectable or recurrent NTRK-fused tumors respond to TRK inhibitors [@laetsch-2018].'],
          ],
        }),
      ],
      ['CMN', 'mesoblastic nephroma', 'ETV6::NTRK3', 'EGFR'],
    ),
    section(
      'ccsk',
      'Clear cell sarcoma of kidney',
      [
        entity({
          name: 'Clear cell sarcoma of kidney (CCSK)',
          tags: ['1–4 years', 'Male predominance', 'Bone metastases'],
          rows: [
            ['Histology', 'Cords and nests of bland ovoid cells with fine, “empty” chromatin separated by a regular arborizing capillary network (“chicken wire”); many patterns (myxoid, sclerosing, cellular, epithelioid, spindle, anaplastic).'],
            ['IHC', 'BCOR nuclear and cyclin D1 positive; WT1, keratin, desmin and CD99 negative.'],
            ['Genetics', 'BCOR internal tandem duplication (~85–90%), YWHAE::NUTM2 (most of the rest) [@ueno-2015].'],
            ['Behavior', 'Bone and brain metastases; late relapses — long follow-up.'],
          ],
        }),
      ],
      ['CCSK', 'clear cell sarcoma', 'BCOR', 'YWHAE'],
    ),
    section(
      'rhabdoid',
      'Malignant rhabdoid tumor',
      [
        entity({
          name: 'Malignant rhabdoid tumor of kidney (MRTK)',
          tags: ['< 2 years', 'INI1 loss', 'Highly aggressive'],
          rows: [
            ['Histology', 'Discohesive sheets of cells with vesicular eccentric nuclei, cherry-red nucleoli and hyaline eosinophilic cytoplasmic inclusions (intermediate filament whorls); infiltrates medulla and vessels.'],
            ['IHC', 'Loss of nuclear INI1 (SMARCB1) with retained internal controls; keratin/EMA and vimentin positive, polyphenotypic.'],
            ['Genetics', 'Biallelic SMARCB1 inactivation (rarely SMARCA4); a quarter to a third of patients carry a germline variant — rhabdoid tumor predisposition syndrome [@foulkes-2017].'],
            ['Associations', 'Synchronous or metachronous AT/RT of the CNS; hypercalcemia.'],
          ],
        }),
        danger('Every rhabdoid tumor warrants germline SMARCB1/SMARCA4 testing and brain MRI. Many other tumors show “rhabdoid features” with retained INI1 — the stain, not the cytology, makes the diagnosis.'),
      ],
      ['rhabdoid', 'INI1', 'SMARCB1', 'MRTK'],
    ),
    section(
      'cystic',
      'Cystic tumors',
      [
        compare(
          { title: 'Pediatric cystic nephroma', tone: 'primary', points: ['Multilocular cyst with thin septa lined by flat/hobnail cells', 'Septa contain only differentiated tissues — no blastema', 'DICER1-associated; may (rarely) progress to anaplastic sarcoma of kidney [@schultz-2018]'] },
          { title: 'Cystic partially differentiated nephroblastoma', tone: 'accent', points: ['Same gross architecture', 'Septa contain blastema and/or embryonal epithelium', 'Part of the Wilms spectrum; excellent prognosis with complete excision'] },
        ),
        p('A solid expansile nodule in a cystic lesion is a Wilms tumor (cystic Wilms) and is staged as such.'),
      ],
      ['cystic nephroma', 'CPDN', 'DICER1'],
    ),
    section(
      'rcc',
      'Renal cell carcinoma in children and adolescents',
      [
        table(
          ['Type', 'Clues', 'IHC / molecular'],
          [
            ['MiT family translocation RCC (TFE3)', 'Papillary and nested clear cells with voluminous cytoplasm, psammoma bodies; prior chemotherapy is a risk factor', 'TFE3 nuclear, cathepsin K, weak/negative keratin; TFE3 fusions (ASPSCR1, PRCC, SFPQ, NONO…) [@argani-2005]'],
            ['TFEB-rearranged RCC', 'Biphasic: large cells with small cells around basement-membrane “rosettes”', 'TFEB, melanocytic markers (HMB45, Melan-A), cathepsin K; MALAT1::TFEB'],
            ['Renal medullary carcinoma', 'Sickle cell trait/disease; infiltrative reticular/cribriform carcinoma with desmoplasia and neutrophils', 'INI1 loss [@calderaro-2012]; highly aggressive'],
            ['Fumarate hydratase–deficient RCC', 'Large nucleoli with perinucleolar halos; HLRCC family history', 'FH loss, 2SC positive; germline FH'],
            ['SDH-deficient RCC', 'Eosinophilic flocculent cytoplasm with vacuoles', 'SDHB loss; germline SDHx'],
            ['ALK-rearranged RCC', 'Some arise in sickle cell trait (VCL::ALK)', 'ALK IHC; targetable'],
            ['Metanephric adenoma', 'Tiny uniform tubules, psammoma bodies; benign', 'WT1 and CD57 positive; BRAF V600E'],
          ],
        ),
      ],
      ['renal cell carcinoma', 'translocation RCC', 'TFE3', 'TFEB', 'renal medullary carcinoma', 'metanephric adenoma'],
    ),
    section(
      'report',
      'Nephrectomy report checklist',
      [
        defs(
          ['Specimen', 'Procedure, laterality, weight (tumor weight matters for very-low-risk Wilms)'],
          ['Histology', 'Type; for Wilms: favorable vs focal/diffuse anaplasia; after chemotherapy: SIOP type and % viable components'],
          ['Extent', 'Capsule, renal sinus soft tissue and vessels, renal vein/IVC thrombus, adjacent organs, rupture'],
          ['Margins and nodes', 'Status and number examined/positive'],
          ['Rests', 'Present/absent; perilobar vs intralobar; nephroblastomatosis'],
          ['Biology', '1p/16q LOH and 1q gain (COG), other molecular results'],
        ),
        ul('Ink the capsule before opening; photograph and block the tumor–sinus interface and the renal vein margin.'),
      ],
      ['nephrectomy', 'synoptic', 'report'],
    ),
  ],
  refs: ['who-peds', 'who-umg', 'cap'],
}

export default content
