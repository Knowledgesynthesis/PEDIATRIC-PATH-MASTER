import type { ModuleContent } from '../types'
import { compare, danger, defs, figure, keyPoint, p, pearl, pitfall, section, table, tool, ul, update } from '../dsl'

const content: ModuleContent = {
  objectives: [
    'Sample and report a placenta using the Amsterdam consensus definitions.',
    'Classify placental lesions into the four major injury patterns and grade them.',
    'Stage and grade acute chorioamnionitis and the fetal inflammatory response.',
    'Organize a stillbirth evaluation and estimate the death-to-delivery interval.',
    'Name a malformation pattern correctly (malformation, deformation, disruption, dysplasia; sequence, association, syndrome).',
  ],
  mustKnow: [
    'Minimum placental sampling: a membrane roll, two umbilical cord cross-sections and three full-thickness blocks of normal-appearing parenchyma, plus any lesion [@khong-2016].',
    'Four major patterns of placental injury: maternal vascular malperfusion, fetal vascular malperfusion, acute (ascending) inflammation and chronic villitis/intervillositis.',
    'High-grade fetal vascular malperfusion: average >15 affected villi per slide (≥45 over three slides) or ≥2 occlusive/non-occlusive thrombi in the chorionic plate or stem villi [@khong-2016; @redline-2018].',
    'Acute chorioamnionitis is staged separately for the maternal side (chorion → amnion → necrosis) and the fetal side (phlebitis/chorionic vasculitis → arteritis → necrotizing funisitis) [@redline-2003].',
    'High-grade villitis of unknown etiology = foci of >10 inflamed villi. Chronic histiocytic intervillositis and massive perivillous fibrin deposition carry high recurrence risk.',
    'In the largest population-based series, a probable or possible cause was found in ~76% of stillbirths; obstetric complications and placental abnormalities lead the list [@scrn-2011].',
    'Chromosomal microarray on fetal or placental tissue is the preferred genetic test after stillbirth — it outperforms karyotype and does not need living cells [@acog-2020].',
    'Maceration gives minimum intervals: desquamation ≥1 cm or cord discoloration ≥6 h; ≥5% body desquamation ≥18 h; brown abdominal skin ≥24 h; mummification ≥2 weeks [@genest-1992c].',
  ],
  sections: [
    section(
      'placenta-exam',
      'Gross examination and sampling',
      [
        table(
          ['Item', 'What to record', 'Why'],
          [
            ['Trimmed weight', 'Weight without cord and membranes, compared with gestational-age references [@pinar-1996]', 'Small placentas accompany MVM and growth restriction; large ones hydrops, diabetes, infection'],
            ['Umbilical cord', 'Length, diameter, insertion (central, eccentric, marginal, velamentous), coiling, knots, number of vessels', 'Velamentous insertion and abnormal coiling predispose to FVM; single umbilical artery prompts a search for anomalies'],
            ['Membranes', 'Completeness, insertion (marginal/circumvallate), color (meconium, hemosiderin), opacity', 'Circumvallation links to chronic abruption; green or opaque membranes to meconium or infection'],
            ['Fetal surface', 'Chorionic vessel thrombi, subchorionic fibrin/hematoma, amnion nodosum', 'Amnion nodosum indicates oligohydramnios'],
            ['Parenchyma', 'Serial slices: infarcts, hematomas, intervillous thrombi, chorangioma, fibrin; % volume involved', 'Lesion burden drives clinical significance'],
          ],
        ),
        keyPoint('Minimum blocks: membrane roll (rupture edge to margin), two cord cross-sections, three full-thickness sections of normal-appearing parenchyma, plus each gross lesion [@khong-2016].'),
        pearl('Abnormal cord coiling is defined by centiles (below the 10th or above the 90th); a mean of roughly 0.2 coils per cm is typical [@delaat-2005].'),
      ],
      ['placental weight', 'sampling', 'cord insertion', 'velamentous', 'coiling'],
    ),
    section(
      'patterns',
      'The four major injury patterns',
      [
        figure('placenta-map', 'Tap a compartment to see the lesions that arise there.'),
        table(
          ['Pattern', 'Mechanism', 'Hallmark lesions', 'Typical clinical correlates'],
          [
            ['Maternal vascular malperfusion', 'Poor spiral-artery remodeling → reduced maternal flow', 'Decidual arteriopathy, infarcts, accelerated villous maturation, distal villous hypoplasia, retroplacental hematoma', 'Preeclampsia, fetal growth restriction, preterm birth, stillbirth'],
            ['Fetal vascular malperfusion', 'Obstructed fetal blood flow (often cord)', 'Chorionic/stem vessel thrombi, avascular villi, villous stromal-vascular karyorrhexis', 'Neonatal encephalopathy, stillbirth, growth restriction'],
            ['Acute inflammation', 'Ascending infection or sterile intra-amniotic inflammation', 'Acute chorioamnionitis, funisitis, chorionic vasculitis', 'Preterm labor/PPROM, early-onset sepsis, neonatal brain injury'],
            ['Chronic inflammation', 'Maternal anti-fetal immune response (or infection)', 'Villitis of unknown etiology, chronic histiocytic intervillositis, chronic chorioamnionitis', 'Growth restriction, recurrent loss'],
          ],
        ),
      ],
      ['MVM', 'FVM', 'Amsterdam', 'placental patterns'],
    ),
    section(
      'mvm',
      'Maternal vascular malperfusion',
      [
        defs(
          ['Decidual arteriopathy', 'Fibrinoid necrosis/acute atherosis, mural hypertrophy, or persistent muscularized basal-plate arteries (failed remodeling).'],
          ['Infarct', 'Collapsed intervillous space with villous necrosis. Any infarct before term is significant; at term, small peripheral infarcts are common and minor.'],
          ['Accelerated villous maturation', 'Small, hypermature villi with increased syncytial knots in a placenta < 37 weeks.'],
          ['Distal villous hypoplasia', 'Sparse, thin, elongated distal villi with widened intervillous spaces.'],
          ['Retroplacental hematoma', 'Clot indenting the maternal surface — the pathologic correlate of abruption (may be absent in acute abruption).'],
        ),
        p('MVM is graded by the number and severity of these features; report the features found rather than a single label [@khong-2016].'),
      ],
      ['decidual arteriopathy', 'infarct', 'accelerated villous maturation', 'distal villous hypoplasia', 'abruption'],
    ),
    section(
      'fvm',
      'Fetal vascular malperfusion',
      [
        ul(
          '**Global (partial) obstruction** — e.g. a long, hypercoiled or velamentous cord — produces scattered small foci of affected villi and vascular ectasia.',
          '**Segmental (complete) obstruction** of a chorionic or stem vessel produces groups of avascular villi downstream of an occlusive thrombus.',
          '**Villous stromal-vascular karyorrhexis** marks recent obstruction; **avascular hyalinized villi** mark older obstruction.',
        ),
        keyPoint([
          'High grade: average >15 affected villi per slide (≥45 across three slides) or ≥2 occlusive/non-occlusive thrombi in chorionic plate or major stem villi [@khong-2016].',
          'State whether the pattern is global, segmental or mixed [@redline-2018].',
        ], 'Grading'),
        pitfall('After intrauterine fetal death the fetal circulation stops, producing diffuse villous stromal-vascular karyorrhexis and later avascular villi — a postmortem change, not FVM. Interpret FVM in stillbirth only when lesions are segmental or clearly older than the death.'),
      ],
      ['thrombosis', 'avascular villi', 'karyorrhexis', 'fetal thrombotic vasculopathy'],
    ),
    section(
      'inflammation',
      'Inflammatory lesions',
      [
        tool('chorio-stager'),
        table(
          ['Response', 'Stage 1', 'Stage 2', 'Stage 3', 'Grade 2 (severe)'],
          [
            ['Maternal', 'Acute subchorionitis or chorionitis', 'Acute chorioamnionitis (chorionic connective tissue and/or amnion)', 'Necrotizing chorioamnionitis', 'Confluent neutrophils or subchorionic microabscesses'],
            ['Fetal', 'Chorionic vasculitis or umbilical phlebitis', 'Umbilical arteritis', 'Necrotizing (concentric) funisitis', 'Near-confluent intramural neutrophils with smooth-muscle damage'],
          ],
          'Staging and grading per Redline et al. and the Amsterdam consensus [@redline-2003; @khong-2016].',
        ),
        compare(
          { title: 'Villitis of unknown etiology (VUE)', tone: 'primary', points: ['Maternal CD8+ T cells within villous stroma, often basal', 'Low grade: foci of ≤10 villi; high grade: foci of >10 villi (patchy or diffuse)', 'High grade with obliterative fetal vasculopathy correlates with growth restriction and recurrence'] },
          { title: 'Infectious villitis', tone: 'accent', points: ['Plasma cells, necrosis, hemosiderin, or viral inclusions → CMV', 'Syphilis: villous enlargement, acute villitis, necrotizing funisitis', 'Toxoplasma, HSV, Zika — request IHC/PCR when the pattern is plasmacytic or necrotizing'] },
        ),
        danger('Chronic histiocytic intervillositis (CD68+ maternal histiocytes filling the intervillous space) recurs in a high proportion of later pregnancies; flag it explicitly for the obstetric team.'),
      ],
      ['chorioamnionitis', 'funisitis', 'villitis', 'VUE', 'intervillositis'],
    ),
    section(
      'other-lesions',
      'Other lesions that matter',
      [
        table(
          ['Lesion', 'Definition', 'Significance'],
          [
            ['Delayed villous maturation', 'Too few vasculosyncytial membranes for gestational age; centrally placed capillaries', 'Maternal diabetes, obesity; associated with term stillbirth'],
            ['Massive perivillous fibrinoid deposition / maternal floor infarction', 'Villi encased in fibrinoid over a large proportion of the parenchyma or the basal plate', 'Growth restriction, loss; high recurrence'],
            ['Chorangioma', 'Capillary hemangioma of the villi', 'Large lesions (>~4–5 cm) cause high-output failure, hydrops'],
            ['Meconium-laden macrophages', 'Pigmented macrophages in membranes or chorionic plate', 'Prolonged exposure can cause myonecrosis of chorionic/cord vessels'],
            ['Diffuse chorioamniotic hemosiderosis', 'Hemosiderin-laden macrophages throughout the membranes', 'Chronic abruption, oligohydramnios'],
          ],
        ),
        keyPoint([
          'Dichorionic dividing membranes have four layers (amnion–chorion–chorion–amnion); monochorionic ones have two (amnion–amnion).',
          'Monochorionic twins share vascular anastomoses; unbalanced arteriovenous connections cause twin–twin transfusion syndrome.',
          'Record placental sharing, cord insertions and vascular anastomoses (injection studies when relevant).',
        ], 'Twin placentas'),
      ],
      ['delayed villous maturation', 'chorangioma', 'twins', 'chorionicity', 'TTTS'],
    ),
    section(
      'stillbirth',
      'Stillbirth evaluation',
      [
        p('Definitions vary: ≥20 weeks in the United States and ≥28 weeks for international (WHO) comparisons. Every evaluation combines the autopsy, the placenta, genetic testing and selected maternal tests [@acog-2020].'),
        table(
          ['Cause category (SCRN)', 'Share of stillbirths with that category as probable/possible cause'],
          [
            ['Obstetric conditions (abruption, PPROM/preterm labor complications, multiple gestation)', '29.3%'],
            ['Placental abnormalities (MVM, FVM, other)', '23.6%'],
            ['Fetal genetic or structural abnormalities', '13.7%'],
            ['Infection (mostly ascending)', '12.9%'],
            ['Umbilical cord abnormalities', '10.4%'],
            ['Hypertensive disorders', '9.2%'],
            ['Other maternal medical conditions', '7.8%'],
          ],
          'Stillbirth Collaborative Research Network population study; a probable or possible cause was found in 76.2% [@scrn-2011]. Categories overlap.',
        ),
        update('Chromosomal microarray is recommended over karyotype after stillbirth: it gives a result from non-viable tissue and detects more abnormalities. Good sources are placenta (chorionic plate near the cord), cord segment, or fetal tissue such as costochondral junction [@acog-2020].'),
        tool('maceration-timer'),
      ],
      ['stillbirth', 'intrauterine fetal death', 'microarray', 'SCRN', 'maceration'],
    ),
    section(
      'dysmorphology',
      'Describing malformations correctly',
      [
        defs(
          ['Malformation', 'Intrinsically abnormal development of a structure (e.g. VSD, cleft lip).'],
          ['Deformation', 'Abnormal form of a normally formed part caused by mechanical force (e.g. positional clubfoot from oligohydramnios).'],
          ['Disruption', 'Breakdown of an originally normal structure (e.g. amniotic band amputation, vascular disruption).'],
          ['Dysplasia', 'Abnormal organization of cells into tissue (e.g. skeletal dysplasia, renal dysplasia).'],
          ['Sequence', 'Cascade from a single primary defect (e.g. oligohydramnios/Potter sequence; Pierre Robin sequence).'],
          ['Association', 'Non-random co-occurrence without a single known cause (e.g. VACTERL).'],
          ['Syndrome', 'Recognized pattern of anomalies with a common cause (e.g. trisomy 18, 22q11.2 deletion).'],
        ),
        pearl('Two or more minor anomalies, or one major anomaly plus minor ones, should prompt a syndromic search and genetic testing.'),
      ],
      ['malformation', 'deformation', 'disruption', 'sequence', 'association', 'syndrome'],
    ),
    section(
      'anomalies',
      'High-yield congenital anomalies',
      [
        table(
          ['Anomaly', 'Key features', 'Associations / pearls'],
          [
            ['Anencephaly', 'Absent calvarium and cerebral hemispheres; area cerebrovasculosa', 'Neural tube closure failure (~day 24–26); periconceptional folic acid markedly reduces risk; adrenal hypoplasia'],
            ['Myelomeningocele', 'Open spinal defect with cord and meninges', 'Chiari II malformation, hydrocephalus'],
            ['Oligohydramnios (Potter) sequence', 'Pulmonary hypoplasia, flattened facies, limb deformations, growth restriction', 'Bilateral renal agenesis, cystic dysplasia, ARPKD, posterior urethral valves, prolonged rupture of membranes'],
            ['Congenital diaphragmatic hernia', 'Usually left posterolateral (Bochdalek); herniated viscera', 'Ipsilateral > contralateral pulmonary hypoplasia and pulmonary hypertension'],
            ['Gastroschisis', 'Full-thickness defect right of the umbilicus; no sac; serositis of exposed bowel', 'Young mothers; usually isolated'],
            ['Omphalocele', 'Midline defect covered by a sac, cord inserting on it', 'Trisomy 13/18, Beckwith–Wiedemann, pentalogy of Cantrell'],
            ['Atrioventricular septal defect', 'Common AV junction', 'Trisomy 21'],
            ['Conotruncal defects (tetralogy, truncus, interrupted arch type B)', 'Outflow tract malformations', '22q11.2 deletion — check thymus and parathyroids'],
            ['Holoprosencephaly', 'Failed forebrain cleavage; midline facial defects', 'Trisomy 13, SHH pathway, maternal diabetes'],
            ['Cystic hygroma / hydrops', 'Nuchal lymphatic sac, edema', 'Turner syndrome (45,X), trisomies, Noonan'],
            ['Triploidy', 'Growth restriction, syndactyly 3/4; large cystic placenta when diandric', 'Diandric triploidy = partial hydatidiform mole'],
          ],
        ),
      ],
      ['anencephaly', 'Potter', 'gastroschisis', 'omphalocele', 'CDH', 'trisomy', 'cardiac defects'],
    ),
  ],
  refs: ['who-peds'],
}

export default content
