import type { ModuleContent } from '../types'
import { compare, defs, entity, keyPoint, p, pearl, pitfall, section, table, ul, update } from '../dsl'

const content: ModuleContent = {
  objectives: [
    'Classify pediatric GI polyps and recognize the polyposis syndromes behind them.',
    'Apply pediatric-specific criteria for IBD, eosinophilic esophagitis and celiac disease.',
    'Recognize the congenital enteropathies and the pathology of infantile-onset IBD.',
    'Approach pediatric thyroid, adrenal cortical and pancreatic tumors, including their syndromic associations.',
  ],
  mustKnow: [
    'A solitary juvenile polyp is the commonest colorectal polyp of childhood and carries no cancer risk; ≥ 5 colorectal juvenile polyps, polyps throughout the GI tract, or any juvenile polyp with a family history defines juvenile polyposis syndrome (SMAD4, BMPR1A).',
    'SMAD4 juvenile polyposis overlaps with hereditary hemorrhagic telangiectasia — screen for both [@cohen-2019].',
    'Pediatric UC can show rectal sparing, patchy inflammation, a cecal patch or upper GI involvement at diagnosis — these alone do not make it Crohn disease [@levine-2014].',
    'Granulomas are found more often in pediatric than adult Crohn disease biopsies; upper endoscopic biopsies raise the yield.',
    'IBD before age 6 (very early onset) raises the question of monogenic disease (IL10 pathway, XIAP, FOXP3, CGD, TTC7A and others) [@uhlig-2014].',
    'EoE (AGREE 2018): symptoms of esophageal dysfunction + ≥ 15 eosinophils/hpf (~60/mm²) + exclusion of other causes; a PPI response no longer excludes EoE [@dellon-2018].',
    'Celiac disease in children: biopsy can be omitted when tTG-IgA ≥ 10× ULN and EMA-IgA is positive in a second sample; otherwise take ≥ 4 duodenal plus ≥ 1 bulb biopsies [@husby-2020].',
    'Thyroid nodules are more often malignant in children than adults; fusion-driven papillary carcinomas (RET, NTRK) dominate in young children and metastasize more [@francis-2015; @franco-2022].',
    'Weiss criteria overcall malignancy in pediatric adrenocortical tumors — use the Wieneke criteria; test for germline TP53 [@wieneke-2003; @ribeiro-2001].',
  ],
  sections: [
    section(
      'polyps',
      'Polyps and polyposis',
      [
        table(
          ['Polyp / syndrome', 'Gene', 'Histology', 'Other features'],
          [
            ['Solitary juvenile polyp', '—', 'Cystically dilated mucus-filled glands in edematous, inflamed lamina propria; eroded surface', 'Ages 2–10; painless rectal bleeding or prolapse; no cancer risk'],
            ['Juvenile polyposis syndrome', 'SMAD4, BMPR1A', 'Juvenile polyps (often more epithelial, fewer stromal); dysplasia possible', 'GI cancer risk; SMAD4: HHT overlap (AV malformations) [@cohen-2019]'],
            ['Peutz–Jeghers syndrome', 'STK11', 'Arborizing smooth muscle framework with normal mucosa', 'Mucocutaneous pigmentation; small-bowel intussusception; ovarian SCTAT, testicular Sertoli tumors'],
            ['PTEN hamartoma tumor syndrome', 'PTEN', 'Mixed hamartomatous, ganglioneuromatous and inflammatory polyps', 'Macrocephaly; thyroid, breast cancer risk'],
            ['Familial adenomatous polyposis', 'APC', 'Adenomas (hundreds); fundic gland polyps', 'Hepatoblastoma, desmoid, medulloblastoma, cribriform–morular thyroid carcinoma'],
            ['Constitutional MMR deficiency', 'Biallelic MLH1/MSH2/MSH6/PMS2', 'Adenomas and early colorectal cancer', 'Café-au-lait macules, high-grade gliomas, T-lymphoblastic lymphoma [@tabori-2017]'],
          ],
        ),
        pearl('Juvenile polyposis criteria (WHO): ≥ 5 juvenile polyps of the colorectum, juvenile polyps throughout the GI tract, or any number of juvenile polyps with a family history of JPS.'),
      ],
      ['juvenile polyp', 'juvenile polyposis', 'SMAD4', 'Peutz-Jeghers', 'FAP', 'PTEN', 'CMMRD'],
    ),
    section(
      'ibd',
      'Pediatric inflammatory bowel disease',
      [
        compare(
          { title: 'Atypical but compatible with UC in children', tone: 'primary', points: ['Rectal sparing or relative sparing', 'Patchy inflammation at diagnosis', 'Short-duration disease without full chronicity', 'Cecal (periappendiceal) patch', 'Upper GI changes (e.g. focal gastritis) without granulomas'] },
          { title: 'Favors Crohn disease', tone: 'accent', points: ['Epithelioid granulomas away from crypt rupture', 'Deep fissuring ulcers, transmural lymphoid aggregates', 'Ileal involvement beyond backwash', 'Perianal disease, strictures, fistulas', 'Focally enhanced gastritis (supportive, not specific)'] },
        ),
        p('These phenotypes are formalized in the revised Porto criteria; classification should integrate endoscopy, imaging and histology [@levine-2014].'),
        keyPoint([
          'Very early onset IBD (< 6 years), and especially infantile onset (< 2 years), prompts evaluation for monogenic disorders [@uhlig-2014].',
          'Biopsy clues: lamina propria lacking plasma cells (immunodeficiency), pigmented macrophages and granulomas (chronic granulomatous disease), prominent crypt apoptosis (immune dysregulation, TTC7A with multiple intestinal atresias), autoimmune-enteropathy pattern (IPEX, FOXP3).',
        ], 'Very early onset IBD'),
      ],
      ['IBD', 'ulcerative colitis', 'Crohn', 'Porto criteria', 'VEO-IBD', 'monogenic IBD'],
    ),
    section(
      'eoe',
      'Eosinophilic esophagitis',
      [
        update('Since the 2018 AGREE consensus, a proton-pump-inhibitor trial is not part of the diagnosis: PPI-responsive esophageal eosinophilia is considered part of the EoE spectrum [@dellon-2018].'),
        defs(
          ['Clinical', 'Symptoms of esophageal dysfunction (dysphagia, food impaction; feeding problems in young children)'],
          ['Histologic threshold', 'Peak ≥ 15 eosinophils per high-power field (~60 per mm²) in at least one biopsy'],
          ['Exclusion', 'Other causes of esophageal eosinophilia (GERD, eosinophilic GI disease beyond the esophagus, achalasia, infection, drug reaction, connective tissue disease)'],
          ['Sampling', 'At least 6 biopsies from at least two levels (proximal and distal)'],
          ['Supportive features', 'Basal zone hyperplasia, dilated intercellular spaces, eosinophil microabscesses, surface layering, lamina propria fibrosis (EoE histologic scoring system)'],
        ),
      ],
      ['eosinophilic esophagitis', 'EoE', 'AGREE', 'eosinophils per hpf'],
    ),
    section(
      'celiac',
      'Celiac disease in children',
      [
        ul(
          'No-biopsy pathway (ESPGHAN 2020): tTG-IgA ≥ 10× upper limit of normal plus positive endomysial IgA in a separate blood sample, with adequate total IgA [@husby-2020].',
          'Otherwise biopsy on a gluten-containing diet: ≥ 4 biopsies from the distal duodenum and ≥ 1 from the bulb.',
          'Histology: intraepithelial lymphocytosis (> 25 per 100 enterocytes), crypt hyperplasia and villous atrophy (Marsh–Oberhuber); patchy changes are common, especially in the bulb.',
        ),
        pitfall('Raised intraepithelial lymphocytes with normal villi are non-specific (NSAIDs, infection, H. pylori, cow-milk protein, autoimmune disease) — correlate with serology.'),
      ],
      ['celiac', 'tTG', 'Marsh', 'intraepithelial lymphocytes'],
    ),
    section(
      'congenital-enteropathies',
      'Congenital enteropathies and infant colitis',
      [
        table(
          ['Disorder', 'Gene', 'Biopsy clue'],
          [
            ['Microvillus inclusion disease', 'MYO5B (STX3)', 'Villous atrophy without inflammation; loss of brush-border CD10/villin with intracytoplasmic CD10+ inclusions; microvillus inclusions on EM'],
            ['Tufting enteropathy', 'EPCAM (SPINT2)', 'Epithelial “tufts” of crowded enterocytes; loss of EpCAM (MOC31) staining'],
            ['Autoimmune enteropathy / IPEX', 'FOXP3 and others', 'Crypt apoptosis, absent Paneth/goblet cells, lymphoplasmacytic infiltrate'],
            ['Food protein–induced allergic proctocolitis', '—', 'Infant with bloody stools; eosinophils in lamina propria and crypts'],
          ],
        ),
      ],
      ['microvillus inclusion disease', 'tufting enteropathy', 'IPEX', 'allergic proctocolitis'],
    ),
    section(
      'thyroid',
      'Thyroid',
      [
        ul(
          'Pediatric thyroid nodules are malignant in roughly a quarter of cases in referral series — several-fold higher than in adults [@francis-2015].',
          'Papillary carcinoma dominates; children present with nodal (and lung) metastases more often than adults yet have very low mortality.',
          'Gene fusions (RET, NTRK1/3, ALK, BRAF fusions) are more frequent than in adults, especially in young children, and associate with metastatic and persistent disease; BRAF V600E is less frequent [@franco-2022].',
          'Diffuse sclerosing PTC is a pediatric/young-adult subtype with extensive lymphatic spread.',
          'Radiation exposure (e.g. Chernobyl) produced solid-pattern PTC driven by CCDC6::RET and NCOA4::RET fusions (RET/PTC1 and RET/PTC3).',
        ),
        table(
          ['Syndrome', 'Thyroid lesion'],
          [
            ['DICER1 syndrome', 'Multinodular goiter, follicular-pattern tumors, pediatric poorly differentiated thyroid carcinoma'],
            ['PTEN hamartoma tumor syndrome', 'Multiple adenomatous nodules, follicular carcinoma'],
            ['FAP', 'Cribriform–morular thyroid carcinoma (nuclear β-catenin, morules)'],
            ['MEN2 (RET)', 'C-cell hyperplasia → medullary carcinoma; prophylactic thyroidectomy timed by RET codon risk'],
          ],
        ),
      ],
      ['thyroid', 'papillary thyroid carcinoma', 'RET', 'NTRK', 'DICER1', 'medullary', 'MEN2'],
    ),
    section(
      'adrenal',
      'Adrenal cortex and paraganglia',
      [
        entity({
          name: 'Pediatric adrenocortical tumors',
          tags: ['Mostly < 5 years', 'Virilization or Cushing syndrome', 'TP53'],
          rows: [
            ['Germline', 'Li–Fraumeni (TP53) is common; the TP53 R337H founder variant explains the high incidence in southern Brazil [@ribeiro-2001]; Beckwith–Wiedemann.'],
            ['Why not Weiss', 'Adult Weiss criteria overcall malignancy in children; many tumors with high Weiss scores behave benignly.'],
            ['Wieneke criteria', 'Weight > 400 g; size > 10.5 cm; extension into periadrenal soft tissue or adjacent organs; invasion of the vena cava; venous invasion; capsular invasion; tumor necrosis; > 15 mitoses per 20 HPF; atypical mitoses. ≤ 2 = benign, 3 = indeterminate, ≥ 4 = malignant [@wieneke-2003].'],
          ],
        }),
        keyPoint([
          'Pediatric pheochromocytoma/paraganglioma is hereditary in a large proportion (up to ~80% in young children): VHL most often, also SDHx, RET, NF1.',
          'Loss of SDHB staining indicates an SDHx-deficient tumor and should trigger germline testing.',
          'Composite pheochromocytoma–neuroblastoma/ganglioneuroma exists.',
        ], 'Pheochromocytoma and paraganglioma'),
      ],
      ['adrenocortical carcinoma', 'Wieneke', 'TP53', 'R337H', 'pheochromocytoma', 'SDHB'],
    ),
    section(
      'pancreas',
      'Pediatric pancreas',
      [
        table(
          ['Entity', 'Key features'],
          [
            ['Pancreatoblastoma', 'Young children; acinar differentiation with squamoid nests; raised AFP; CTNNB1/APC; Beckwith–Wiedemann and FAP associations'],
            ['Solid pseudopapillary neoplasm', 'Adolescent girls; pseudopapillae, hyaline globules; CTNNB1 with nuclear β-catenin, loss of E-cadherin, CD10+'],
            ['Congenital hyperinsulinism', 'Focal form (paternal ABCC8/KCNJ11 variant + somatic loss of maternal 11p15) is cured by partial resection; diffuse form shows islet cells with enlarged nuclei throughout — frozen sections guide surgery'],
          ],
        ),
        pearl('In focal congenital hyperinsulinism, the surgeon relies on frozen sections to find the lesion and confirm normal pancreas at the margins.'),
      ],
      ['pancreatoblastoma', 'solid pseudopapillary', 'hyperinsulinism'],
    ),
  ],
  refs: ['who-dig6', 'who-endo'],
}

export default content
