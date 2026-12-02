import type { ModuleContent } from '../types'
import { compare, danger, entity, figure, keyPoint, p, pearl, pitfall, section, table, ul } from '../dsl'

const content: ModuleContent = {
  objectives: [
    'Classify hepatoblastoma with the international consensus and report the components that change treatment.',
    'Apply CHIC risk factors and PRETEXT concepts at the level a pathologist needs.',
    'Recognize pediatric HCC (including fibrolamellar carcinoma), undifferentiated embryonal sarcoma and mesenchymal hamartoma.',
    'Name hepatic vascular tumors correctly and avoid obsolete terminology.',
  ],
  mustKnow: [
    'Hepatoblastoma is the most common primary liver malignancy of childhood (mostly 6 months–3 years); risk factors: very low birth weight/prematurity, Beckwith–Wiedemann, FAP (APC), trisomy 18.',
    'International consensus types: epithelial (fetal — well-differentiated or crowded/mitotically active — embryonal, small cell undifferentiated, cholangioblastic, macrotrabecular) and mixed epithelial–mesenchymal (with or without teratoid features) [@lopez-terrada-2014].',
    'Pure well-differentiated fetal hepatoblastoma (≤ 2 mitoses/10 HPF) that is completely resected at diagnosis can be treated with surgery alone [@katzenstein-2019].',
    'Stain INI1 in any small cell undifferentiated component — INI1-negative tumors are rhabdoid tumors.',
    'CHIC risk factors: PRETEXT group, metastasis, AFP ≤ 100 ng/mL, age ≥ 8 years, and PRETEXT annotation factors (V, P, E, F, R) [@meyers-2017; @towbin-2018].',
    'AFP must be read against age-specific norms — very high values are physiologic at birth [@blohm-1998].',
    'Fibrolamellar carcinoma: adolescents, non-cirrhotic liver, large oncocytic cells in lamellar fibrosis, CK7+/CD68+, DNAJB1::PRKACA [@honeyman-2014].',
    'Bile salt export pump (BSEP, ABCB11) deficiency carries a real risk of HCC in early childhood [@knisely-2006].',
    'Focal hepatic hemangiomas are usually congenital (GLUT1−); multifocal/diffuse ones are infantile (GLUT1+), and diffuse disease can cause consumptive hypothyroidism [@christison-2007; @huang-2000].',
  ],
  sections: [
    section(
      'approach',
      'Age-based approach to a pediatric liver mass',
      [
        table(
          ['Age', 'Leading considerations'],
          [
            ['Neonate–infant', 'Hepatic hemangioma (congenital or infantile), mesenchymal hamartoma, hepatoblastoma, metastatic neuroblastoma (stage MS)'],
            ['1–3 years', 'Hepatoblastoma; embryonal RMS of the biliary tree (with jaundice)'],
            ['5–10 years', 'Undifferentiated embryonal sarcoma; hepatoblastoma less often; HCC with predisposing disease'],
            ['Adolescents', 'Fibrolamellar carcinoma, conventional HCC, hepatocellular adenoma, FNH, metastases'],
          ],
        ),
        pearl('Serum AFP is hugely elevated in most hepatoblastomas, but neonatal AFP is physiologically in the tens of thousands of ng/mL and falls toward adult values over the first year. Always compare with age-specific references [@blohm-1998].'),
      ],
      ['liver mass', 'AFP', 'differential'],
    ),
    section(
      'hepatoblastoma',
      'Hepatoblastoma',
      [
        figure('hepatoblastoma-patterns'),
        table(
          ['Consensus category', 'Defining features', 'Clinical relevance'],
          [
            ['Fetal, well-differentiated', 'Uniform small cells in thin trabeculae, clear/dark pattern, ≤ 2 mitoses/10 HPF', 'Pure WDF resected upfront → surgery alone'],
            ['Fetal, crowded / mitotically active', 'Higher N:C ratio, more mitoses, less glycogen', 'Standard treatment'],
            ['Pleomorphic fetal', 'Nuclear pleomorphism; usually after chemotherapy', 'Distinguish from HCC'],
            ['Embryonal', 'Crowded angulated cells forming acini/pseudorosettes; strong nuclear β-catenin', 'Common component'],
            ['Small cell undifferentiated (SCU)', 'Sheets of small blue cells', 'Stain INI1: loss = rhabdoid tumor. INI1-retained SCU is reported with its proportion'],
            ['Cholangioblastic', 'Ductular structures, often at tumor periphery', 'CK7/CK19+; do not confuse with bile duct proliferation'],
            ['Macrotrabecular', 'Trabeculae > 5 cells thick (fetal/embryonal cells)', 'Separate from HCC'],
            ['Mixed epithelial–mesenchymal', 'Osteoid-like matrix, cartilage, spindle stroma ± teratoid elements (neuroepithelium, melanin, squamous)', 'Common after chemotherapy'],
          ],
          'International pediatric liver tumor consensus classification [@lopez-terrada-2014].',
        ),
        entity({
          name: 'Hepatoblastoma — biology and reporting',
          rows: [
            ['IHC', 'Nuclear β-catenin (embryonal > fetal); glypican-3 (fine granular in fetal, diffuse in embryonal); glutamine synthetase diffuse in fetal; HepPar1; CK19 in cholangioblastic; INI1 retained.'],
            ['Molecular', 'WNT activation in most (CTNNB1 deletions/mutations; APC in FAP); NFE2L2 mutations and TERT promoter mutations associate with aggressive or HCC-like tumors.'],
            ['Risk (CHIC)', 'PRETEXT group, metastasis, AFP ≤ 100 ng/mL, age ≥ 8 years, annotation factors V, P, E, F, R [@meyers-2017].'],
            ['Report', 'Every histologic component with proportion; SCU with INI1 result; margins; vascular invasion; % viable tumor after chemotherapy; background liver.'],
          ],
        }),
        keyPoint('Hepatoblastoma in a child with no syndrome? Offer APC germline testing — FAP is found in a meaningful minority of apparently sporadic cases.'),
        pitfall('In older children, tumors with both hepatoblastoma and HCC features are best called “hepatocellular neoplasm, NOS” and treated with HCC-type approaches according to protocol [@lopez-terrada-2014].'),
      ],
      ['hepatoblastoma', 'fetal', 'embryonal', 'small cell undifferentiated', 'CHIC', 'PRETEXT', 'beta-catenin', 'glypican-3'],
    ),
    section(
      'hcc',
      'Hepatocellular carcinoma in children',
      [
        table(
          ['Setting', 'Examples'],
          [
            ['Inherited cholestasis / metabolic', 'BSEP deficiency (PFIC2) [@knisely-2006], tyrosinemia type 1, glycogen storage disease I/III, Alagille syndrome'],
            ['Chronic liver disease', 'Perinatally acquired hepatitis B, biliary atresia after Kasai, congenital portosystemic shunts (Abernethy)'],
            ['No background disease', 'Adolescents: conventional HCC or fibrolamellar carcinoma'],
          ],
        ),
        entity({
          name: 'Fibrolamellar carcinoma',
          tags: ['Adolescents/young adults', 'Non-cirrhotic liver', 'DNAJB1::PRKACA'],
          rows: [
            ['Gross', 'Large solitary mass, often with a central scar.'],
            ['Histology', 'Large polygonal oncocytic cells with prominent nucleoli, pale bodies and hyaline globules, separated by parallel lamellar collagen bands.'],
            ['IHC', 'CK7+ and CD68+ (both together are characteristic), HepPar1+, arginase-1+.'],
            ['Molecular', 'DNAJB1::PRKACA in nearly all [@honeyman-2014]; PRKAR1A loss in Carney complex–associated tumors. The fusion has also been described in oncocytic pancreatobiliary neoplasms, so it is not strictly organ-specific.'],
          ],
        }),
      ],
      ['HCC', 'fibrolamellar', 'DNAJB1', 'PRKACA', 'BSEP', 'tyrosinemia'],
    ),
    section(
      'ues',
      'Undifferentiated embryonal sarcoma of the liver',
      [
        entity({
          name: 'Undifferentiated embryonal sarcoma (UES)',
          tags: ['6–10 years', 'Normal AFP', 'Cystic on imaging'],
          rows: [
            ['Gross/imaging', 'Large mass that looks cystic on CT/MRI but is gelatinous and solid when cut.'],
            ['Histology', 'Pleomorphic spindle, stellate and bizarre giant cells in myxoid stroma; eosinophilic PAS+, diastase-resistant hyaline globules; entrapped bile ducts at the periphery.'],
            ['IHC', 'Non-specific (vimentin, CD10, focal keratin/desmin); glypican-3 may be expressed.'],
            ['Genetics', 'TP53 alterations; 19q13.4 rearrangements shared with mesenchymal hamartoma, from which some UES arise.'],
            ['Outcome', 'Formerly dismal; now most children survive with chemotherapy and complete resection.'],
          ],
        }),
        pitfall('Biliary embryonal rhabdomyosarcoma (toddlers, obstructive jaundice) is the key differential — look for a cambium layer and myogenin.'),
      ],
      ['undifferentiated embryonal sarcoma', 'UES', '19q13'],
    ),
    section(
      'mh',
      'Mesenchymal hamartoma',
      [
        ul(
          'Benign developmental lesion of infants (usually < 2 years); large multicystic mass.',
          'Loose edematous mesenchyme with branching bile ducts (ductal plate–like) and islands of hepatocytes; cysts from degenerated mesenchyme or dilated ducts/lymphatics.',
          'Recurrent 19q13.4 rearrangement (activating a chromosome-19 microRNA cluster) links it to UES; rare malignant transformation.',
        ),
      ],
      ['mesenchymal hamartoma', '19q13'],
    ),
    section(
      'vascular',
      'Hepatic vascular tumors',
      [
        compare(
          { title: 'Congenital hepatic hemangioma', tone: 'primary', points: ['Solitary (focal) lesion, fully grown at birth', 'GLUT1 negative', 'Often rapidly involuting; may cause transient thrombocytopenia or shunting'] },
          { title: 'Infantile hepatic hemangioma', tone: 'accent', points: ['Multifocal or diffuse; often with cutaneous hemangiomas', 'GLUT1 positive; proliferates then involutes', 'Diffuse disease: high-output failure, abdominal compartment syndrome, consumptive hypothyroidism (type 3 deiodinase) [@huang-2000]'] },
        ),
        danger('Hepatic angiosarcoma in children is rare but aggressive; any multilayered, atypical endothelium in a “hemangioma” deserves careful review. Avoid the obsolete label “infantile hemangioendothelioma” [@christison-2007; @issva-2018].'),
      ],
      ['hepatic hemangioma', 'GLUT1', 'angiosarcoma', 'hypothyroidism'],
    ),
    section(
      'other',
      'Other liver lesions in children',
      [
        table(
          ['Lesion', 'Pearl'],
          [
            ['Focal nodular hyperplasia', 'After chemotherapy/radiation, in portosystemic shunts; map-like glutamine synthetase'],
            ['Hepatocellular adenoma', 'Glycogen storage disease, androgens, shunts; β-catenin–activated subtype carries malignant risk'],
            ['Calcifying nested stromal–epithelial tumor', 'Older children; nests of epithelioid/spindle cells with desmoplasia and calcification; CTNNB1'],
            ['Metastases', 'Neuroblastoma (infants), Wilms, rhabdomyosarcoma, DSRCT, lymphoma'],
          ],
        ),
        p('Infant cholestasis and metabolic liver disease are covered in [Neonatal pathology](/neonatal#cholestasis).'),
      ],
      ['FNH', 'adenoma', 'calcifying nested stromal epithelial tumor'],
    ),
  ],
  refs: ['who-peds', 'who-dig6', 'cap'],
}

export default content
