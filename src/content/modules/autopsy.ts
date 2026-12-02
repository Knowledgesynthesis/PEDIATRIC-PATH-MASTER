import type { ModuleContent } from '../types'
import { danger, defs, keyPoint, ol, pearl, pitfall, section, table, tool, ul } from '../dsl'

const content: ModuleContent = {
  objectives: [
    'Prepare for a perinatal or pediatric autopsy so genetic, metabolic and microbiologic answers remain possible.',
    'Perform a systematic external and internal examination with the right measurements for gestational age.',
    'Interpret organ immaturity, growth restriction and maceration correctly.',
    'Apply a standard protocol to sudden unexpected infant death and know which findings explain it.',
  ],
  mustKnow: [
    'Plan sampling before the first incision: cultures early and sterile, frozen tissue, fibroblast culture, blood or bile spots, and tissue for chromosomal microarray.',
    'Foot length correlates closely with gestational age and is most useful when the body is macerated or disrupted.',
    'Lung:body weight ratio below 0.015 (< 28 weeks) or 0.012 (≥ 28 weeks) supports pulmonary hypoplasia [@askenazi-1979].',
    'The lung flotation test is unreliable for deciding live birth: putrefaction gas and resuscitation make lungs float; poorly aerated lungs of a liveborn infant can sink.',
    'Thymic stress involution and a high brain-to-liver weight ratio point to chronic stress and asymmetric growth restriction.',
    'Maceration and placental changes give minimum death-to-delivery intervals [@genest-1992b; @genest-1992c].',
    'SIDS is a diagnosis of exclusion after a complete autopsy, death-scene investigation and review of the clinical history [@krous-2004].',
    'Always examine the placenta with the fetus; it explains a large share of stillbirths [@scrn-2011].',
  ],
  sections: [
    section(
      'prep',
      'Before you cut',
      [
        ol(
          'Confirm consent scope (full, limited, external only; retention of organs; genetic testing).',
          'Review the obstetric and neonatal history, prenatal imaging and laboratory results.',
          'Request skeletal survey (and postmortem MRI if available) — mandatory for suspected skeletal dysplasia or injury.',
          'Photograph front, back, face (frontal and profile), hands, feet and every anomaly with a scale and identifier.',
          'Take microbiology samples early with sterile technique (heart blood, lung, spleen; CSF when relevant).',
          'Save genetic material: placenta near the cord insertion, a cord segment, or fetal tissue (e.g. costochondral junction) for microarray; frozen tissue for sequencing [@acog-2020].',
          'If a metabolic disorder is possible: frozen liver, heart and muscle; skin in culture medium for fibroblasts; blood and bile spots; glutaraldehyde-fixed tissue for EM.',
        ),
        pitfall('Formalin-fixed tissue cannot grow fibroblasts or give reliable enzyme assays. Sample for metabolic studies before fixation — or the opportunity is gone.'),
      ],
      ['consent', 'skeletal survey', 'photography', 'cultures', 'metabolic', 'microarray'],
    ),
    section(
      'external',
      'External examination',
      [
        table(
          ['Measurement', 'Use'],
          [
            ['Body weight', 'Growth assessment against gestational-age charts'],
            ['Crown–heel and crown–rump length', 'Growth and proportion (short-limbed dysplasias)'],
            ['Head circumference', 'Micro-/macrocephaly; brain-sparing growth restriction'],
            ['Foot length', 'Gestational age estimate, robust in maceration'],
            ['Inner/outer canthal distance, palpebral fissures, philtrum, ear position', 'Dysmorphology'],
          ],
        ),
        ul(
          'Assess gestational age from skin, lanugo, ear cartilage, breast tissue, genitalia and plantar creases, then compare with dates and measurements.',
          'Examine systematically head-to-toe: craniofacial features, palate, neck (hygroma), chest, abdominal wall, genitalia, anus, spine, limbs and digits.',
          'Describe maceration precisely — it sets the minimum interval since death.',
        ),
        tool('maceration-timer'),
      ],
      ['measurements', 'foot length', 'gestational age', 'dysmorphology', 'maceration'],
    ),
    section(
      'internal',
      'Internal examination',
      [
        table(
          ['System', 'Technique and checks'],
          [
            ['In situ', 'Situs, organ positions, diaphragm, ductus arteriosus, umbilical vessels, effusions'],
            ['Heart', 'Sequential segmental analysis: atrial situs → atrioventricular connections → ventriculoarterial connections; foramen ovale and ductus are normally patent at birth'],
            ['Lungs', 'Weigh, calculate lung:body weight ratio, inflate before sampling; radial alveolar count for hypoplasia'],
            ['Gastrointestinal', 'Rotation, atresia/stenosis, meconium distribution, NEC, Meckel diverticulum'],
            ['Genitourinary', 'Renal agenesis/dysplasia, ureters, bladder, urethral valves'],
            ['Central nervous system', 'Fix the whole brain before slicing when immature or macerated; assess gyration against gestational age; inspect spinal cord'],
            ['Placenta', 'Always examined with the fetus'],
          ],
        ),
        danger('The hydrostatic (flotation) test does not establish live birth. Gas from putrefaction or resuscitation makes lungs float, and lungs of a liveborn infant who breathed poorly can sink.'),
      ],
      ['segmental analysis', 'lung weight', 'brain fixation', 'flotation test'],
    ),
    section(
      'interpretation',
      'Interpreting immaturity and growth',
      [
        table(
          ['Organ', 'Normal for gestational age', 'Points to disease'],
          [
            ['Lung', 'Stage-appropriate canalicular/saccular architecture', 'Low lung weight ratio or RAC (hypoplasia); hyaline membranes; inflammation'],
            ['Kidney', 'Nephrogenic zone until ~34–36 weeks', 'Dysplasia, cysts, nephrogenic rests'],
            ['Liver', 'Small hematopoietic foci', 'Expanded extramedullary hematopoiesis (hemolysis, hypoxia, infection), cholestasis, fibrosis, siderosis'],
            ['Brain', 'Sulcation appropriate to age; germinal matrix in preterm', 'Malformation of cortical development, hemorrhage, white-matter injury'],
            ['Adrenal', 'Large fetal cortex', 'Hypoplasia (anencephaly, ACTH deficiency), hemorrhage, cytomegaly'],
            ['Thymus', 'Large and lymphocyte-rich', 'Stress involution: chronic illness or stress lasting days or more'],
          ],
        ),
        keyPoint('Brain-sparing growth restriction raises the brain:liver weight ratio well above the normal ~3:1 at term; a ratio above ~4:1 supports asymmetric fetal growth restriction.'),
      ],
      ['organ weights', 'growth restriction', 'brain liver ratio', 'thymus'],
    ),
    section(
      'suid',
      'Sudden unexpected infant death',
      [
        defs(
          ['SUID', 'Any sudden, unexpected death of an infant < 1 year, explained or unexplained after investigation.'],
          ['SIDS', 'Sudden unexpected death of an infant < 1 year with onset of the fatal episode apparently during sleep, that remains unexplained after a complete autopsy, death-scene investigation and review of the clinical history [@krous-2004].'],
          ['Triple-risk model', 'Vulnerable infant + critical developmental period (peak 2–4 months) + exogenous stressor (prone or side sleeping, soft bedding, bed-sharing, overheating, smoke exposure).'],
        ),
        table(
          ['Explains death when found', 'Supporting investigation'],
          [
            ['Infection: myocarditis, pneumonia, meningitis, sepsis', 'Histology of heart and lungs in multiple blocks; cultures; viral PCR'],
            ['Unrecognized structural heart disease (e.g. anomalous coronary artery origin)', 'Careful cardiac dissection'],
            ['Inborn errors of metabolism (e.g. fatty acid oxidation defects with microvesicular steatosis)', 'Acylcarnitine profile from blood/bile spots; frozen liver'],
            ['Cardiac channelopathy or cardiomyopathy gene variant', 'Postmortem (molecular) genetic testing'],
            ['Inflicted injury', 'Skeletal survey; examination of brain, eyes and optic nerve sheaths, spinal cord; involve the medicolegal investigator'],
          ],
        ),
        pitfall('Intrathoracic petechiae, mild pulmonary congestion and edema, and minor airway inflammation are common in SIDS and do not explain death by themselves.'),
        pearl('Safe-sleep counseling targets the stressors: supine sleep on a firm, separate surface without soft bedding [@moon-2022].'),
      ],
      ['SIDS', 'SUID', 'safe sleep', 'triple risk', 'sudden infant death'],
    ),
    section(
      'report',
      'Synthesis and report',
      [
        ul(
          'Integrate autopsy, placenta, imaging, genetics and microbiology into a clinicopathologic correlation.',
          'State the cause of death and contributing conditions, and the level of certainty.',
          'For stillbirth, use a structured cause-of-death classification (e.g. INCODE) so audits are comparable [@scrn-2011].',
          'Flag findings with recurrence risk (aneuploidy, single-gene disorders, chronic histiocytic intervillositis, massive perivillous fibrin) and recommend genetic counseling.',
        ),
      ],
      ['cause of death', 'INCODE', 'recurrence risk'],
    ),
  ],
  refs: ['who-peds'],
}

export default content
