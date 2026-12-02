import type { ModuleContent } from '../types'
import { compare, figure, keyPoint, p, pearl, pitfall, section, table, tool, ul } from '../dsl'

const content: ModuleContent = {
  objectives: [
    'Recognize the normal immature structures that most often mimic disease in fetal, neonatal and infant tissue.',
    'Stage lung development by gestational age and apply the criteria for pulmonary hypoplasia.',
    'Explain nephrogenesis, nephrogenic rests and renal dysplasia.',
    'Date fetal hematopoiesis, adrenal involution and cerebral maturation well enough to judge “normal for age”.',
  ],
  mustKnow: [
    'Lung stages: embryonic (4–7 wk) → pseudoglandular (5–17) → canalicular (16–26) → saccular (24–38) → alveolar (36 wk into childhood). Most alveoli form after birth.',
    'Pulmonary hypoplasia: lung:body weight ratio < 0.015 before 28 weeks or < 0.012 from 28 weeks, and/or a reduced radial alveolar count [@askenazi-1979].',
    'Nephrogenesis ends at ~34–36 weeks; a subcapsular nephrogenic zone is normal before then. Nephrogenic rests are abnormal persistent foci and are Wilms precursors [@beckwith-1990].',
    'Renal dysplasia = abnormal metanephric differentiation: primitive ducts with fibromuscular collars ± metaplastic cartilage, usually with urinary tract obstruction.',
    'The liver is the main hematopoietic organ in mid-gestation; small foci of hepatic hematopoiesis at birth are normal.',
    'The fetal adrenal cortex is huge at term and involutes over the first months; scattered adrenal cytomegaly is normal, diffuse cytomegaly suggests Beckwith–Wiedemann.',
    'The external granular layer of the cerebellum persists until about 1 year and can mimic medulloblastoma or meningeal infiltrate.',
    'The fetal brain is smooth until ~20–24 weeks; do not call lissencephaly before the expected sulci appear.',
  ],
  sections: [
    section(
      'mimics',
      'Normal immaturity that mimics disease',
      [
        table(
          ['Normal structure', 'Age window', 'Can be mistaken for', 'How to tell'],
          [
            ['Nephrogenic zone (blastema, comma/S-shaped bodies)', 'Until ~34–36 weeks; a little longer in preterm infants', 'Nephrogenic rest, Wilms tumor', 'Continuous subcapsular band with orderly maturation; no mass'],
            ['Hepatic hematopoiesis', 'Prominent mid-gestation; small foci at birth', 'Leukemic infiltrate, metastatic small cell tumor', 'Mixed erythroid, myeloid and megakaryocytic lineages in sinusoids'],
            ['Fetal adrenal cortex; neuroblastic nodules', 'Fetus and young infant', 'Adrenal hyperplasia; neuroblastoma', 'Microscopic “neuroblastoma in situ” nodules are found in a small proportion of infant adrenals and usually regress'],
            ['External granular layer (cerebellum)', 'Birth to ~1 year', 'Medulloblastoma, meningeal spread', 'Uniform subpial band over all folia, no mass, inward migration'],
            ['Germinal matrix', 'Most prominent 24–32 weeks; gone by ~36', 'Embryonal tumor, hemorrhage', 'Periventricular location, fragile vessels'],
            ['Cortical thymocytes', 'Throughout childhood', 'T-lymphoblastic lymphoma', 'Keratin+ epithelial meshwork, Hassall corpuscles, mixed maturation (CD1a/TdT+ cortex, mature medulla)'],
            ['OCT4+ gonocytes in the testis', 'First year of life', 'GCNIS', 'Normal delayed maturation in infants; GCNIS is diagnosed after the first year'],
            ['Physis, callus, fracture repair', 'Growing skeleton', 'Osteosarcoma, chondrosarcoma', 'Orderly zonation and maturation; radiologic correlation'],
            ['Pseudoglandular fetal lung', 'Before ~17 weeks', 'Adenocarcinoma, CPAM', 'Gestational age; uniform tubules in loose mesenchyme'],
          ],
        ),
        pitfall('High N:C ratio and mitoses are expected in developing tissue. Judge every “worrying” finding against the gestational or postnatal age, corrected for prematurity.'),
      ],
      ['immature', 'mimic', 'normal histology'],
    ),
    section(
      'lung',
      'Lung development and pulmonary hypoplasia',
      [
        tool('lung-development'),
        table(
          ['Stage', 'Weeks', 'Key events', 'Clinical anchor'],
          [
            ['Embryonic', '4–7', 'Lung bud from foregut; lobar bronchi', 'Tracheoesophageal fistula, lung agenesis, sequestration'],
            ['Pseudoglandular', '5–17', 'All conducting airways formed', 'CDH (diaphragm closes ~8 wk), CPAM'],
            ['Canalicular', '16–26', 'Acini form, capillaries meet epithelium, type I/II cells', 'Limit of viability ~22–24 wk; oligohydramnios causes hypoplasia'],
            ['Saccular', '24–38', 'Terminal saccules; surfactant rises', 'RDS in preterm infants'],
            ['Alveolar', '36 wk → childhood', 'Secondary septation; capillary layer thins', 'Alveolar simplification in BPD, trisomy 21'],
          ],
        ),
        keyPoint([
          'Lung:body weight ratio < 0.015 (< 28 weeks) or < 0.012 (≥ 28 weeks) supports pulmonary hypoplasia [@askenazi-1979].',
          'Radial alveolar count (RAC) — the number of alveoli crossed by a perpendicular from a respiratory bronchiole to the nearest septum or pleura — is low for gestational age.',
          'Edema, congestion and hemorrhage inflate lung weight; RAC and gross inflation help when the ratio is borderline.',
        ], 'Pulmonary hypoplasia criteria'),
        p('Causes cluster as **compression** (CDH, pleural effusion, thoracic dysplasias), **oligohydramnios** (renal agenesis, obstructive uropathy, prolonged membrane rupture) and **reduced fetal breathing** (neuromuscular disease).'),
      ],
      ['pseudoglandular', 'canalicular', 'saccular', 'alveolar', 'radial alveolar count', 'hypoplasia'],
    ),
    section(
      'kidney',
      'Kidney: nephrogenesis, rests and dysplasia',
      [
        p('The metanephros forms at ~5 weeks when the ureteric bud induces the metanephric mesenchyme. Nephrons form in successive generations at the capsule until ~34–36 weeks; a term kidney holds on average about a million nephrons, with very wide variation. In preterm infants nephrogenesis continues briefly after birth, often with abnormal glomeruli.'),
        figure('nephrogenic-rests'),
        compare(
          { title: 'Nephrogenic zone (normal)', tone: 'good', points: ['Continuous subcapsular band before ~36 weeks', 'Orderly maturation toward the medulla', 'No mass; disappears on schedule'] },
          { title: 'Nephrogenic rest (abnormal)', tone: 'bad', points: ['Discrete focus persisting after nephrogenesis ends', 'Perilobar (sharp, peripheral) or intralobar (irregular, deep)', 'Present in ~1% of infant kidneys but in a substantial share of Wilms tumor kidneys and nearly all bilateral cases [@beckwith-1990]'] },
        ),
        keyPoint([
          'Renal dysplasia is a malformation, not a neoplasm: disorganized parenchyma, primitive ducts with fibromuscular collars, ± metaplastic cartilage, often cysts.',
          'It usually accompanies obstruction or reflux during development (posterior urethral valves, ureteropelvic junction obstruction) or is part of CAKUT.',
          'Multicystic dysplastic kidney is the extreme form; the opposite kidney often has its own urinary tract anomaly.',
        ], 'Renal dysplasia'),
      ],
      ['nephrogenesis', 'nephrogenic zone', 'nephrogenic rest', 'dysplasia', 'CAKUT'],
    ),
    section(
      'liver',
      'Liver: hematopoiesis and the ductal plate',
      [
        ul(
          'Hematopoiesis moves from yolk sac (weeks 3–8) to liver (from ~6 weeks, dominant in mid-gestation) to bone marrow (dominant in the third trimester).',
          'Small hepatic hematopoietic foci at birth are normal and fade over the first weeks; persistent or expanding extramedullary hematopoiesis suggests hemolysis, hypoxia, congenital infection or marrow failure.',
          'Intrahepatic bile ducts develop from the **ductal plate**, a double layer of periportal hepatoblasts that is remodeled into tubular ducts. Failure of remodeling — *ductal plate malformation* — underlies congenital hepatic fibrosis (with ARPKD), Caroli disease and von Meyenburg complexes.',
          'Hepatocyte giant cell transformation and canalicular cholestasis are nonspecific neonatal injury responses (sepsis, TPN, metabolic disease) — see [Neonatal cholestasis](/neonatal#cholestasis).',
        ),
      ],
      ['extramedullary hematopoiesis', 'ductal plate'],
    ),
    section(
      'adrenal',
      'Adrenal gland',
      [
        ul(
          'At term the adrenal is relatively huge (about one third the size of the kidney, versus about one thirtieth in adults); most of it is the **fetal zone**.',
          'The fetal zone involutes after birth by apoptosis, with hemorrhage and congestion that can be dramatic in the first week; this is the setting for neonatal adrenal hemorrhage.',
          'Scattered cytomegalic cortical cells are normal; diffuse **adrenal cytomegaly** is a feature of Beckwith–Wiedemann spectrum.',
          'Congenital adrenal hyperplasia produces a “cerebriform” hyperplastic cortex; testicular adrenal rest tumors can follow in males.',
        ),
      ],
      ['fetal zone', 'adrenal cytomegaly', 'neuroblastoma in situ'],
    ),
    section(
      'lymphoid',
      'Thymus and lymphoid tissue',
      [
        ul(
          'The thymus is largest relative to body size at birth; its absolute weight peaks around puberty before fatty involution.',
          '**Stress (accidental) involution** — cortical lymphocyte depletion, starry-sky macrophages, enlarged and calcified Hassall corpuscles — signals illness lasting days or more and is a useful autopsy finding.',
          'Reactive follicular hyperplasia is the rule in pediatric lymph nodes; florid germinal centers in children are usually benign.',
        ),
        pitfall('A small anterior mediastinal biopsy full of TdT+ CD1a+ T cells can be normal thymus or thymoma rather than T-lymphoblastic lymphoma. Look for the keratin-positive epithelial meshwork, Hassall corpuscles and a mixture of maturation stages.'),
      ],
      ['thymus', 'stress involution', 'Hassall'],
    ),
    section(
      'bone',
      'Growing bone',
      [
        figure('growth-plate'),
        ul(
          'Rickets widens and disorganizes the hypertrophic zone and leaves unmineralized osteoid seams.',
          'Fracture callus and the primary spongiosa contain brisk, plump osteoblasts and cartilage — in a biopsy without imaging they can mimic osteosarcoma.',
          'Physeal cartilage in curettings can mimic a cartilage tumor; check the location on imaging.',
        ),
      ],
      ['physis', 'growth plate', 'callus'],
    ),
    section(
      'brain',
      'Brain maturation',
      [
        ul(
          'The **germinal matrix** is a richly vascular periventricular proliferative zone, maximal at 24–32 weeks; its fragile vessels explain germinal matrix–intraventricular hemorrhage in preterm infants.',
          'Primary sulci appear in sequence from mid-gestation; the cortex looks smooth until ~20–24 weeks and gyration is largely complete by term.',
          'Myelination proceeds caudal-to-rostral and continues for years after birth; pale unmyelinated white matter in an infant is normal.',
          'The external granular layer of the cerebellum persists until about 1 year of age.',
        ),
        pearl('Assess gyral maturity against gestational age before diagnosing lissencephaly or polymicrogyria; macerated and immature brains are best fixed whole before cutting.'),
      ],
      ['germinal matrix', 'sulcation', 'myelination', 'external granular layer'],
    ),
  ],
}

export default content
