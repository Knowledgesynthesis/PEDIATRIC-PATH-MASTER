import type { ModuleContent } from '../types'
import { compare, danger, entity, figure, flow, keyPoint, p, pearl, pitfall, section, table, tool, ul } from '../dsl'

const content: ModuleContent = {
  objectives: [
    'Distinguish RDS, “old” and “new” bronchopulmonary dysplasia, aspiration and congenital pneumonia at autopsy.',
    'Classify congenital lung malformations and recognize the CPAM–pleuropulmonary blastoma trap.',
    'Approach diffuse lung disease of infancy, including ACDMPV and surfactant disorders.',
    'Diagnose Hirschsprung disease on an adequate biopsy and recognize an inadequate one.',
    'Separate biliary atresia from other causes of infantile cholestasis on liver biopsy.',
    'Recognize the main cystic and dysplastic kidney diseases of infancy.',
  ],
  mustKnow: [
    'RDS: hyaline membranes line respiratory bronchioles and alveolar ducts, with collapsed alveoli beyond. They take hours to form.',
    '“New” BPD of the surfactant era is arrested development — fewer, larger, simplified alveoli and dysmorphic capillaries — rather than the fibrosis and airway injury of “old” BPD [@husain-1998].',
    'A large-cyst lung lesion in a child under ~4 years may be type I pleuropulmonary blastoma (DICER1), not a type 4 CPAM — look for a cambium-like layer of primitive cells under the epithelium [@schultz-2018].',
    'Refractory pulmonary hypertension in a term newborn → think alveolar capillary dysplasia with misalignment of pulmonary veins (FOXF1).',
    'Hirschsprung disease: absent ganglion cells on an adequate biopsy taken ≥2 cm above the dentate line, loss of calretinin-positive mucosal nerve fibrils, usually hypertrophic submucosal nerves [@kyrklund-2020; @kapur-calretinin-2009].',
    'Biliary atresia biopsy: bile plugs in portal ductules, ductular reaction and portal edema/fibrosis favor obstruction; earlier Kasai portoenterostomy gives better native-liver survival [@russo-2016; @serinet-2009].',
    'Any conjugated bilirubin >1 mg/dL (17 µmol/L) in an infant is abnormal and needs evaluation [@fawaz-2017].',
    'Gestational alloimmune liver disease (neonatal hemochromatosis) is diagnosed by extrahepatic siderosis and C5b-9 complement deposition on hepatocytes [@pan-2010].',
  ],
  sections: [
    section(
      'rds-bpd',
      'Respiratory distress syndrome and bronchopulmonary dysplasia',
      [
        flow(['Surfactant deficiency (prematurity)', 'Alveolar collapse at end-expiration', 'Hypoxia and shear injury to epithelium', 'Plasma exudation and fibrin', 'Hyaline membranes along distal airways'], 'Pathogenesis of RDS'),
        figure('hyaline-membranes'),
        ul(
          'Risk rises the earlier the birth; also male sex, maternal diabetes, cesarean delivery without labor and perinatal asphyxia. Antenatal corticosteroids and surfactant reduce it.',
          'Membranes appear over the first hours (rarely before ~4 h) and organize after 2–3 days; yellow membranes suggest hyperbilirubinemia.',
          'Complications: pulmonary interstitial emphysema, pneumothorax, hemorrhage, BPD.',
        ),
        compare(
          {
            title: '“Old” BPD (pre-surfactant era)',
            tone: 'neutral',
            points: ['Severe airway injury, squamous metaplasia, bronchiolitis obliterans', 'Alternating fibrotic and overinflated (emphysematous) regions', 'Vascular remodeling and pulmonary hypertension'],
          },
          {
            title: '“New” BPD (current)',
            tone: 'primary',
            points: ['Extremely preterm infants (often < 28 weeks)', 'Fewer, larger, simplified alveoli: arrested alveolarization', 'Dysmorphic, reduced capillaries; little fibrosis or airway injury [@husain-1998]'],
          },
        ),
        p('Clinically, BPD is defined by supplemental oxygen at 28 days, with severity graded at 36 weeks postmenstrual age [@jobe-2001].'),
      ],
      ['RDS', 'hyaline membrane disease', 'surfactant', 'BPD', 'bronchopulmonary dysplasia'],
    ),
    section(
      'neonatal-lung-other',
      'Aspiration, pneumonia and air leak',
      [
        table(
          ['Entity', 'Setting', 'Histology', 'Pearl'],
          [
            ['Amniotic fluid aspiration', 'Any perinatal death', 'Squames and amniotic debris in airspaces', 'Marks intrauterine gasping (hypoxia), not a cause of death by itself'],
            ['Meconium aspiration syndrome', 'Term/post-term, fetal distress', 'Meconium (golden-brown), squames, lanugo, mucus; chemical pneumonitis', 'Surfactant inactivation and persistent pulmonary hypertension'],
            ['Congenital/early-onset pneumonia', 'Ascending infection (GBS, E. coli, Listeria)', 'Neutrophils and debris in airspaces, often with amniotic contents', 'Usually accompanied by acute chorioamnionitis with a fetal response'],
            ['Late-onset pneumonia', 'NICU, ventilated infants', 'Bronchopneumonia; organisms from the environment (staphylococci, gram-negatives, Candida)', 'Correlate with cultures and lines'],
            ['Pulmonary interstitial emphysema', 'Ventilated preterm infants', 'Air in interstitium/lymphatics; persistent form lined by foreign-body giant cells', 'Can mimic cystic malformation'],
          ],
        ),
        pitfall('Squames alone in a stillborn or newborn lung are not “aspiration pneumonia”. Pneumonia requires an inflammatory infiltrate; amniotic contents alone indicate gasping in utero.'),
      ],
      ['meconium aspiration', 'congenital pneumonia', 'amniotic fluid', 'PIE'],
    ),
    section(
      'lung-malformations',
      'Congenital lung malformations',
      [
        table(
          ['Stocker type', 'Frequency', 'Level / lining', 'Cysts', 'Pearls'],
          [
            ['0 (acinar dysplasia)', 'Rare', 'Trachea/bronchi only', 'None — small firm lungs', 'Incompatible with life'],
            ['1', 'Most common (~60–70%)', 'Bronchial/bronchiolar; ciliated columnar', 'Large (up to ~10 cm), few', 'Mucinous cell clusters (KRAS-mutant) can progress to mucinous adenocarcinoma'],
            ['2', '~15–20%', 'Bronchiolar; cuboidal-columnar', '0.5–2 cm, back-to-back', 'Often with other anomalies; common within sequestrations'],
            ['3', '~5–10%', 'Bronchiolar/alveolar duct', 'Microscopic — solid adenomatoid', 'Large lesions → mediastinal shift, hydrops'],
            ['4', '~10–15%', 'Distal acinar; flattened type I/II cells', 'Large, peripheral, thin-walled', 'Overlaps with type I pleuropulmonary blastoma'],
          ],
          'Classification after Stocker [@stocker-2002]. Many malformations are hybrids (e.g. CPAM within a sequestration).',
        ),
        danger('Type I (cystic) pleuropulmonary blastoma looks like a type 4 CPAM grossly. Search the septa for primitive small cells or rhabdomyoblasts beneath the epithelium and nodules of immature cartilage; test for DICER1 when in doubt [@schultz-2018].'),
        ul(
          '**Bronchopulmonary sequestration**: lung tissue with a systemic arterial supply and no normal bronchial connection; intralobar (within visceral pleura) or extralobar (own pleura, often near the diaphragm).',
          '**Congenital lobar overinflation**: overdistended lobe (usually left upper) from bronchial cartilage deficiency or compression; alveoli normal or increased in number.',
          '**Bronchogenic cyst**: cartilage, smooth muscle and respiratory epithelium in the wall; mediastinal or intrapulmonary.',
          '**Congenital diaphragmatic hernia**: hypoplastic lungs with fewer airway generations and muscularized small arteries (pulmonary hypertension).',
        ),
      ],
      ['CPAM', 'CCAM', 'sequestration', 'pleuropulmonary blastoma', 'lobar emphysema', 'bronchogenic cyst'],
    ),
    section(
      'chILD',
      'Diffuse lung disease of infancy (chILD)',
      [
        p('The ATS classification groups disorders most prevalent in infancy; biopsy should be inflated, sampled for electron microscopy and frozen for genetics [@kurland-2013; @deutsch-2007].'),
        table(
          ['Category', 'Entities', 'Pathology clue'],
          [
            ['Diffuse developmental disorders', 'Acinar dysplasia; congenital alveolar dysplasia; ACDMPV (FOXF1)', 'ACDMPV: pulmonary veins misaligned within bronchovascular bundles beside arteries, few capillaries in contact with epithelium, lobular maldevelopment'],
            ['Growth abnormalities', 'Pulmonary hypoplasia, BPD, CHD-related, trisomy 21', 'Alveolar simplification (enlarged, simplified airspaces)'],
            ['Specific conditions of undefined etiology', 'Pulmonary interstitial glycogenosis; neuroendocrine cell hyperplasia of infancy (NEHI)', 'PIG: glycogen-laden (PAS+, diastase-sensitive) interstitial mesenchymal cells, often with growth abnormality. NEHI: near-normal histology with increased bombesin+ neuroendocrine cells in bronchioles'],
            ['Surfactant dysfunction', 'SFTPB, SFTPC, ABCA3, NKX2-1, CSF2RA/B', 'PAP, chronic pneumonitis of infancy, DIP or NSIP patterns; EM of lamellar bodies (abnormal in ABCA3)'],
          ],
        ),
        pearl('ACDMPV presents within hours to days as refractory persistent pulmonary hypertension of the newborn, often with gastrointestinal, genitourinary or cardiac malformations. It is uniformly fatal without transplant — make the diagnosis on autopsy lung to allow FOXF1 testing and counseling.'),
      ],
      ['ACDMPV', 'FOXF1', 'PIG', 'NEHI', 'surfactant protein', 'ABCA3', 'chILD'],
    ),
    section(
      'brain',
      'Perinatal brain injury',
      [
        table(
          ['Lesion', 'Population', 'Pathology'],
          [
            ['Germinal matrix–intraventricular hemorrhage', 'Preterm (< 32 weeks)', 'Hemorrhage from fragile germinal matrix vessels; graded I–IV (Papile); grade IV is now regarded as periventricular hemorrhagic venous infarction [@papile-1978]'],
            ['Periventricular leukomalacia / white matter injury', 'Preterm', 'Focal periventricular necrosis (may cavitate) plus diffuse gliosis with loss of premyelinating oligodendrocytes'],
            ['Hypoxic-ischemic encephalopathy', 'Term', 'Selective neuronal necrosis (hippocampus, deep grey nuclei, brainstem), parasagittal watershed injury'],
            ['Pontosubicular necrosis', 'Late preterm/term', 'Karyorrhectic neurons in basis pontis and subiculum'],
            ['Kernicterus', 'Severe hyperbilirubinemia', 'Yellow staining and neuronal necrosis in globus pallidus, subthalamic nucleus, hippocampus, dentate nucleus'],
          ],
        ),
      ],
      ['germinal matrix hemorrhage', 'IVH', 'PVL', 'HIE', 'kernicterus'],
    ),
    section(
      'gi',
      'Necrotizing enterocolitis and bowel obstruction',
      [
        entity({
          name: 'Necrotizing enterocolitis (NEC)',
          tags: ['Preterm infants', 'Ileocecal region', 'Surgical emergency'],
          rows: [
            ['Pathogenesis', 'Immature mucosal barrier and immunity, dysbiosis and enteral (especially formula) feeding → mucosal injury, bacterial invasion and ischemic necrosis [@neu-2011].'],
            ['Gross', 'Distended, discolored, friable bowel; pneumatosis (gas in the wall); perforation.'],
            ['Histology', 'Coagulative (ischemic) mucosal necrosis extending transmurally, hemorrhage, pneumatosis cysts, bacteria; reparative granulation tissue and strictures later.'],
            ['Staging', 'Clinical-radiologic Bell staging guides management [@bell-1978].'],
            ['Pathologist tasks', 'Assess margins for viability, extent of necrosis and perforation; look for other causes (Hirschsprung enterocolitis, volvulus, CMV).'],
          ],
        }),
        table(
          ['Obstruction', 'Key pathology', 'Association'],
          [
            ['Esophageal atresia ± TEF', 'Proximal pouch with distal TEF most common', 'VACTERL; polyhydramnios'],
            ['Duodenal atresia', 'Intrinsic web/atresia; “double bubble”', 'Trisomy 21, annular pancreas'],
            ['Jejunoileal atresia', 'Ischemic in utero event; apple-peel type with absent SMA branches', 'Vascular accident, gastroschisis'],
            ['Meconium ileus', 'Inspissated meconium obstructing the ileum', 'Cystic fibrosis in the large majority — request CFTR/sweat testing'],
            ['Malrotation with volvulus', 'Narrow mesenteric base twisting', 'Midgut infarction'],
          ],
        ),
      ],
      ['NEC', 'necrotizing enterocolitis', 'atresia', 'meconium ileus', 'malrotation'],
    ),
    section(
      'hirschsprung',
      'Hirschsprung disease',
      [
        p('Failure of craniocaudal neural crest migration leaves a distal segment without ganglion cells. The aganglionosis starts at the internal sphincter and extends proximally for a variable length; about three quarters of cases are rectosigmoid. RET is the major susceptibility gene and trisomy 21 is present in a notable minority [@kapur-2009].'),
        tool('hirschsprung-sim'),
        keyPoint([
          'Take suction biopsies at least 2 cm above the dentate line (3 cm from the anal verge) with submucosa about as thick as the mucosa [@kyrklund-2020].',
          'Examine many levels before calling ganglion cells absent; neonatal ganglion cells are small and immature.',
          'Calretinin: positive mucosal nerve fibrils in lamina propria/muscularis mucosae exclude aganglionosis at that level; their absence supports it [@kapur-calretinin-2009].',
          'Hypertrophic submucosal nerves (>40 µm) support the diagnosis but are often absent in total colonic aganglionosis.',
        ], 'Diagnostic criteria'),
        pitfall('At pull-through, a frozen section must show normal ganglion cells around the full circumference of the proximal margin. Transition-zone bowel (patchy, reduced ganglia, hypertrophic nerves) causes persistent obstruction.'),
      ],
      ['Hirschsprung', 'aganglionosis', 'calretinin', 'suction rectal biopsy', 'RET'],
    ),
    section(
      'cholestasis',
      'Infantile cholestasis',
      [
        p('Conjugated (direct) bilirubin above 1.0 mg/dL (17 µmol/L) is abnormal at any age in infancy; biliary atresia must be identified quickly because surgical outcome depends on age at Kasai portoenterostomy [@fawaz-2017; @serinet-2009].'),
        compare(
          {
            title: 'Favors biliary atresia (obstruction)',
            tone: 'bad',
            points: ['Bile plugs in portal ductules', 'Ductular reaction at the portal margins', 'Portal stromal edema and fibrosis', 'Ductal plate–like configuration in some'],
          },
          {
            title: 'Favors “neonatal hepatitis” pattern',
            tone: 'primary',
            points: ['Prominent giant-cell transformation and lobular disarray', 'Hepatocellular and canalicular cholestasis without ductular plugs', 'Extramedullary hematopoiesis', 'Portal tracts relatively unremarkable'],
          },
        ),
        p('These distinctions come from a multicenter study in which bile plugs, ductular reaction and portal edema best predicted biliary atresia [@russo-2016]. Early biopsies (first weeks of life) can be non-diagnostic — repeat or proceed to cholangiography if suspicion remains.'),
        table(
          ['Cause', 'Biopsy clue', 'Confirm with'],
          [
            ['Alagille syndrome (JAG1, NOTCH2)', 'Paucity of interlobular bile ducts (may be absent early in infancy)', 'Genetic testing; extrahepatic features'],
            ['α1-antitrypsin deficiency (PiZZ)', 'PAS-positive diastase-resistant globules (may be absent in early infancy)', 'Serum level and phenotype'],
            ['PFIC1 (ATP8B1) / PFIC2 (ABCB11)', 'Low-GGT cholestasis; PFIC2: giant-cell hepatitis, absent BSEP staining; HCC risk in early childhood [@knisely-2006]', 'Genetics; BSEP IHC'],
            ['PFIC3 (ABCB4/MDR3)', 'High GGT; ductular reaction, biliary fibrosis', 'Genetics; MDR3 IHC'],
            ['GALD (neonatal hemochromatosis)', 'Severe injury/fibrosis, hepatocyte siderosis; C5b-9 on hepatocytes', 'Extrahepatic siderosis (lip minor salivary gland biopsy, MRI) [@whitington-2012]'],
            ['Congenital infection (CMV, syphilis, HSV)', 'Inclusions, plasma cells, necrosis', 'IHC/PCR, serology'],
            ['Parenteral nutrition, sepsis', 'Canalicular cholestasis, ductular reaction, steatosis', 'Clinical context'],
            ['Metabolic (galactosemia, tyrosinemia, NPC, citrin)', 'Steatosis, pseudoacinar change, foamy cells', 'Biochemical and genetic tests'],
          ],
        ),
      ],
      ['biliary atresia', 'Kasai', 'neonatal hepatitis', 'Alagille', 'PFIC', 'alpha-1 antitrypsin', 'GALD', 'neonatal hemochromatosis'],
    ),
    section(
      'kidney',
      'Cystic and dysplastic kidneys of infancy',
      [
        table(
          ['Disease', 'Genetics', 'Kidneys', 'Liver / other'],
          [
            ['ARPKD', 'PKHD1 (fibrocystin), autosomal recessive', 'Bilaterally enlarged; fusiform, radially oriented dilated collecting ducts reaching the capsule', 'Congenital hepatic fibrosis (ductal plate malformation) in all; Potter sequence when severe'],
            ['ADPKD (early onset)', 'PKD1/PKD2', 'Cysts from any nephron segment, including glomerular cysts', 'Usually adult disease; rare in utero presentation'],
            ['Multicystic dysplastic kidney', 'Usually sporadic', 'Unilateral mass of cysts with dysplastic stroma, primitive ducts, cartilage', 'Contralateral urinary tract anomalies are common'],
            ['Obstructive cystic dysplasia', 'Urethral valves, atresia', 'Subcapsular cysts and dysplasia with hydronephrosis', 'Oligohydramnios sequence'],
            ['Glomerulocystic disease', 'HNF1B, early ADPKD, TSC', 'Dilated Bowman spaces', 'HNF1B: diabetes, genital tract anomalies'],
            ['Nephronophthisis', 'NPHP genes (ciliopathy)', 'Small/normal kidneys, corticomedullary cysts, thickened tubular basement membranes', 'A leading genetic cause of childhood kidney failure; extrarenal ciliopathy features'],
          ],
        ),
        p('Nephrogenic rests and Wilms tumor precursors are covered in [Pediatric renal tumors](/renal-tumors#rests).'),
      ],
      ['ARPKD', 'ADPKD', 'MCDK', 'nephronophthisis', 'glomerulocystic', 'cystic kidney'],
    ),
    section(
      'metabolic',
      'Storage and metabolic disease at a glance',
      [
        table(
          ['Disorder', 'Tissue findings', 'Do not miss'],
          [
            ['Gaucher (GBA1)', 'Kupffer cells/macrophages with “crumpled tissue-paper” cytoplasm', 'Type 2 presents in infancy (neurologic); hydrops'],
            ['Niemann–Pick A/B (SMPD1) and C (NPC1/2)', 'Foamy macrophages and hepatocytes; sea-blue histiocytes', 'NPC is a cause of neonatal cholestasis'],
            ['Lysosomal acid lipase deficiency (Wolman)', 'Microvesicular steatosis, foamy macrophages; adrenal calcification', 'Fatal in infancy without enzyme replacement'],
            ['Glycogen storage I / III / IV', 'Swollen pale hepatocytes, mosaic pattern, steatosis; GSD IV: PAS+ diastase-resistant inclusions and cirrhosis', 'GSD I: hepatocellular adenomas and HCC risk'],
            ['Pompe (GSD II)', 'Vacuolated cardiomyocytes and skeletal muscle with lysosomal glycogen', 'Infantile hypertrophic cardiomyopathy'],
            ['Mitochondrial DNA depletion (POLG, DGUOK, MPV17)', 'Microvesicular steatosis, oncocytic hepatocytes, cholestasis', 'Acute liver failure; valproate sensitivity (POLG)'],
          ],
        ),
        pearl('When a metabolic disease is possible: freeze liver and muscle, keep tissue in glutaraldehyde for electron microscopy, send a skin biopsy for fibroblast culture and save blood/bile spots for acylcarnitines — before formalin.'),
      ],
      ['storage disease', 'Gaucher', 'Niemann-Pick', 'Wolman', 'glycogen storage', 'mitochondrial'],
    ),
  ],
  refs: ['who-peds'],
}

export default content
