/**
 * Reference library. Journal articles link to a PubMed title search unless a
 * verified DOI/official URL is given; WHO volumes link to WHO Tumours Online.
 */
export interface Ref {
  key: string
  authors: string
  title: string
  source: string
  year: number
  url?: string
  book?: boolean
}

const WHO_ONLINE = 'https://tumourclassification.iarc.who.int/'

const list: Ref[] = [
  // ── WHO classifications ───────────────────────────────────────────────
  { key: 'who-peds', authors: 'WHO Classification of Tumours Editorial Board', title: 'Paediatric Tumours. WHO Classification of Tumours, 5th ed., vol. 7', source: 'Lyon: IARC', year: 2023, url: WHO_ONLINE, book: true },
  { key: 'who-cns', authors: 'WHO Classification of Tumours Editorial Board', title: 'Central Nervous System Tumours. WHO Classification of Tumours, 5th ed., vol. 6', source: 'Lyon: IARC', year: 2021, url: WHO_ONLINE, book: true },
  { key: 'who-stb5', authors: 'WHO Classification of Tumours Editorial Board', title: 'Soft Tissue and Bone Tumours. WHO Classification of Tumours, 5th ed., vol. 3', source: 'Lyon: IARC', year: 2020, url: WHO_ONLINE, book: true },
  { key: 'who-dig6', authors: 'WHO Classification of Tumours Editorial Board', title: 'Digestive System Tumours. WHO Classification of Tumours, 6th ed., vol. 1', source: 'Lyon: IARC', year: 2026, url: WHO_ONLINE, book: true },
  { key: 'who-umg', authors: 'WHO Classification of Tumours Editorial Board', title: 'Urinary and Male Genital Tumours. WHO Classification of Tumours, 5th ed., vol. 8', source: 'Lyon: IARC', year: 2022, url: WHO_ONLINE, book: true },
  { key: 'who-fg', authors: 'WHO Classification of Tumours Editorial Board', title: 'Female Genital Tumours. WHO Classification of Tumours, 5th ed., vol. 4', source: 'Lyon: IARC', year: 2020, url: WHO_ONLINE, book: true },
  { key: 'who-endo', authors: 'WHO Classification of Tumours Editorial Board', title: 'Endocrine and Neuroendocrine Tumours. WHO Classification of Tumours, 5th ed., vol. 10', source: 'Lyon: IARC', year: 2022, url: WHO_ONLINE, book: true },
  { key: 'hornick-2026', authors: 'Hornick JL, Bovée JVMG, Antonescu CR, et al.', title: 'The 2026 World Health Organization Classification of Tumors of Soft Tissue and Bone: 6th Edition', source: 'Am J Surg Pathol. 2026;50(12):e48-e64', year: 2026, url: 'https://doi.org/10.1097/PAS.0000000000002624' },
  { key: 'louis-2021', authors: 'Louis DN, Perry A, Wesseling P, et al.', title: 'The 2021 WHO Classification of Tumors of the Central Nervous System: a summary', source: 'Neuro Oncol. 2021;23(8):1231-1251', year: 2021 },
  { key: 'alaggio-2022', authors: 'Alaggio R, Amador C, Anagnostopoulos I, et al.', title: 'The 5th edition of the World Health Organization Classification of Haematolymphoid Tumours: Lymphoid Neoplasms', source: 'Leukemia. 2022;36(7):1720-1748', year: 2022 },
  { key: 'khoury-2022', authors: 'Khoury JD, Solary E, Abla O, et al.', title: 'The 5th edition of the World Health Organization Classification of Haematolymphoid Tumours: Myeloid and Histiocytic/Dendritic Neoplasms', source: 'Leukemia. 2022;36(7):1703-1719', year: 2022 },
  { key: 'arber-2022', authors: 'Arber DA, Orazi A, Hasserjian RP, et al.', title: 'International Consensus Classification of Myeloid Neoplasms and Acute Leukemias: integrating morphologic, clinical, and genomic data', source: 'Blood. 2022;140(11):1200-1228', year: 2022 },
  { key: 'cap', authors: 'College of American Pathologists', title: 'Cancer Protocol Templates (Wilms tumor, neuroblastoma, hepatoblastoma, rhabdomyosarcoma, Ewing sarcoma; current versions)', source: 'Northfield, IL: CAP', year: 2025, url: 'https://www.cap.org/protocols-and-guidelines/cancer-reporting-tools/cancer-protocol-templates', book: true },

  // ── Placenta, stillbirth, perinatal autopsy ───────────────────────────
  { key: 'khong-2016', authors: 'Khong TY, Mooney EE, Ariel I, et al.', title: 'Sampling and definitions of placental lesions: Amsterdam Placental Workshop Group Consensus Statement', source: 'Arch Pathol Lab Med. 2016;140(7):698-713', year: 2016, url: 'https://doi.org/10.5858/arpa.2015-0225-CC' },
  { key: 'redline-2003', authors: 'Redline RW, Faye-Petersen O, Heller D, et al.', title: 'Amniotic infection syndrome: nosology and reproducibility of placental reaction patterns', source: 'Pediatr Dev Pathol. 2003;6(5):435-448', year: 2003 },
  { key: 'redline-2018', authors: 'Redline RW, Ravishankar S.', title: 'Fetal vascular malperfusion, an update', source: 'APMIS. 2018;126(7):561-569', year: 2018 },
  { key: 'genest-1992a', authors: 'Genest DR, Williams MA, Greene MF.', title: 'Estimating the time of death in stillborn fetuses: I. Histologic evaluation of fetal organs; an autopsy study of 150 stillborns', source: 'Obstet Gynecol. 1992;80(4):575-584', year: 1992 },
  { key: 'genest-1992b', authors: 'Genest DR.', title: 'Estimating the time of death in stillborn fetuses: II. Histologic evaluation of the placenta; a study of 71 stillborns', source: 'Obstet Gynecol. 1992;80(4):585-592', year: 1992 },
  { key: 'genest-1992c', authors: 'Genest DR, Singer DB.', title: 'Estimating the time of death in stillborn fetuses: III. External fetal examination; a study of 86 stillborns', source: 'Obstet Gynecol. 1992;80(4):593-600', year: 1992 },
  { key: 'scrn-2011', authors: 'Stillbirth Collaborative Research Network Writing Group.', title: 'Causes of death among stillbirths', source: 'JAMA. 2011;306(22):2459-2468', year: 2011 },
  { key: 'acog-2020', authors: 'American College of Obstetricians and Gynecologists; Society for Maternal-Fetal Medicine.', title: 'Obstetric Care Consensus No. 10: Management of Stillbirth', source: 'Obstet Gynecol. 2020;135(3):e110-e132', year: 2020 },
  { key: 'delaat-2005', authors: 'de Laat MW, Franx A, van Alderen ED, Nikkels PG, Visser GH.', title: 'The umbilical coiling index, a review of the literature', source: 'J Matern Fetal Neonatal Med. 2005;17(2):93-100', year: 2005 },
  { key: 'pinar-1996', authors: 'Pinar H, Sung CJ, Oyer CE, Singer DB.', title: 'Reference values for singleton and twin placental weights', source: 'Pediatr Pathol Lab Med. 1996;16(6):901-907', year: 1996 },
  { key: 'askenazi-1979', authors: 'Askenazi SS, Perlman M.', title: 'Pulmonary hypoplasia: lung weight and radial alveolar count as criteria of diagnosis', source: 'Arch Dis Child. 1979;54(8):614-618', year: 1979 },
  { key: 'krous-2004', authors: 'Krous HF, Beckwith JB, Byard RW, et al.', title: 'Sudden infant death syndrome and unclassified sudden infant deaths: a definitional and diagnostic approach', source: 'Pediatrics. 2004;114(1):234-238', year: 2004 },
  { key: 'moon-2022', authors: 'Moon RY, Carlin RF, Hand I; Task Force on SIDS and Committee on Fetus and Newborn.', title: 'Sleep-related infant deaths: updated 2022 recommendations for reducing infant deaths in the sleep environment', source: 'Pediatrics. 2022;150(1):e2022057990', year: 2022 },

  // ── Neonatal lung, brain, GI, liver ───────────────────────────────────
  { key: 'stocker-2002', authors: 'Stocker JT.', title: 'Congenital pulmonary airway malformation: a new name for and an expanded classification of congenital cystic adenomatoid malformation of the lung', source: 'Histopathology. 2002;41(Suppl 2):424-431', year: 2002 },
  { key: 'deutsch-2007', authors: 'Deutsch GH, Young LR, Deterding RR, et al.', title: 'Diffuse lung disease in young children: application of a novel classification scheme', source: 'Am J Respir Crit Care Med. 2007;176(11):1120-1128', year: 2007 },
  { key: 'kurland-2013', authors: 'Kurland G, Deterding RR, Hagood JS, et al.', title: 'An official American Thoracic Society clinical practice guideline: classification, evaluation, and management of childhood interstitial lung disease in infancy', source: 'Am J Respir Crit Care Med. 2013;188(3):376-394', year: 2013 },
  { key: 'jobe-2001', authors: 'Jobe AH, Bancalari E.', title: 'Bronchopulmonary dysplasia', source: 'Am J Respir Crit Care Med. 2001;163(7):1723-1729', year: 2001 },
  { key: 'husain-1998', authors: 'Husain AN, Siddiqui NH, Stocker JT.', title: 'Pathology of arrested acinar development in postsurfactant bronchopulmonary dysplasia', source: 'Hum Pathol. 1998;29(7):710-717', year: 1998 },
  { key: 'papile-1978', authors: 'Papile LA, Burstein J, Burstein R, Koffler H.', title: 'Incidence and evolution of subependymal and intraventricular hemorrhage: a study of infants with birth weights less than 1,500 gm', source: 'J Pediatr. 1978;92(4):529-534', year: 1978 },
  { key: 'bell-1978', authors: 'Bell MJ, Ternberg JL, Feigin RD, et al.', title: 'Neonatal necrotizing enterocolitis. Therapeutic decisions based upon clinical staging', source: 'Ann Surg. 1978;187(1):1-7', year: 1978 },
  { key: 'neu-2011', authors: 'Neu J, Walker WA.', title: 'Necrotizing enterocolitis', source: 'N Engl J Med. 2011;364(3):255-264', year: 2011 },
  { key: 'kyrklund-2020', authors: 'Kyrklund K, Sloots CEJ, de Blaauw I, et al.', title: "ERNICA guidelines for the management of rectosigmoid Hirschsprung's disease", source: 'Orphanet J Rare Dis. 2020;15(1):164', year: 2020, url: 'https://doi.org/10.1186/s13023-020-01362-3' },
  { key: 'kapur-2009', authors: 'Kapur RP.', title: "Practical pathology and genetics of Hirschsprung's disease", source: 'Semin Pediatr Surg. 2009;18(4):212-223', year: 2009 },
  { key: 'kapur-calretinin-2009', authors: 'Kapur RP, Reed RC, Finn LS, Patterson K, Johanson J, Rutledge JC.', title: 'Calretinin immunohistochemistry versus acetylcholinesterase histochemistry in the evaluation of suction rectal biopsies for Hirschsprung Disease', source: 'Pediatr Dev Pathol. 2009;12(1):6-15', year: 2009 },
  { key: 'russo-2016', authors: 'Russo P, Magee JC, Anders RA, et al.', title: 'Key histopathologic features of liver biopsies that distinguish biliary atresia from other causes of infantile cholestasis and their correlation with outcome: a multicenter study', source: 'Am J Surg Pathol. 2016;40(12):1601-1615', year: 2016 },
  { key: 'serinet-2009', authors: 'Serinet MO, Wildhaber BE, Broué P, et al.', title: 'Impact of age at Kasai operation on its results in late childhood and adolescence: a rational basis for biliary atresia screening', source: 'Pediatrics. 2009;123(5):1280-1286', year: 2009 },
  { key: 'fawaz-2017', authors: 'Fawaz R, Baumann U, Ekong U, et al.', title: 'Guideline for the evaluation of cholestatic jaundice in infants: joint recommendations of NASPGHAN and ESPGHAN', source: 'J Pediatr Gastroenterol Nutr. 2017;64(1):154-168', year: 2017 },
  { key: 'whitington-2012', authors: 'Whitington PF.', title: 'Gestational alloimmune liver disease and neonatal hemochromatosis', source: 'Semin Liver Dis. 2012;32(4):325-332', year: 2012 },
  { key: 'pan-2010', authors: 'Pan X, Kelly S, Melin-Aldana H, Malladi P, Whitington PF.', title: 'Novel mechanism of fetal hepatocyte injury in congenital alloimmune hepatitis involves the terminal complement cascade', source: 'Hepatology. 2010;51(6):2061-2068', year: 2010 },

  // ── Neuroblastic & renal tumors ───────────────────────────────────────
  { key: 'shimada-1999', authors: 'Shimada H, Ambros IM, Dehner LP, et al.', title: 'The International Neuroblastoma Pathology Classification (the Shimada system)', source: 'Cancer. 1999;86(2):364-372', year: 1999 },
  { key: 'peuchmaur-2003', authors: "Peuchmaur M, d'Amore ES, Joshi VV, et al.", title: 'Revision of the International Neuroblastoma Pathology Classification: confirmation of favorable and unfavorable prognostic subsets in ganglioneuroblastoma, nodular', source: 'Cancer. 2003;98(10):2274-2281', year: 2003 },
  { key: 'monclair-2009', authors: 'Monclair T, Brodeur GM, Ambros PF, et al.', title: 'The International Neuroblastoma Risk Group (INRG) staging system: an INRG Task Force report', source: 'J Clin Oncol. 2009;27(2):298-303', year: 2009 },
  { key: 'cohn-2009', authors: 'Cohn SL, Pearson AD, London WB, et al.', title: 'The International Neuroblastoma Risk Group (INRG) classification system: an INRG Task Force report', source: 'J Clin Oncol. 2009;27(2):289-297', year: 2009 },
  { key: 'irwin-2021', authors: 'Irwin MS, Naranjo A, Zhang FF, et al.', title: "Revised neuroblastoma risk classification system: a report from the Children's Oncology Group", source: 'J Clin Oncol. 2021;39(29):3229-3241', year: 2021 },
  { key: 'hata-2015', authors: 'Hata JL, Correa H, Krishnan C, et al.', title: 'Diagnostic utility of PHOX2B in primary and treated neuroblastoma and in neuroblastoma metastatic to the bone marrow', source: 'Arch Pathol Lab Med. 2015;139(4):543-546', year: 2015 },
  { key: 'beckwith-1990', authors: 'Beckwith JB, Kiviat NB, Bonadio JF.', title: "Nephrogenic rests, nephroblastomatosis, and the pathogenesis of Wilms' tumor", source: 'Pediatr Pathol. 1990;10(1-2):1-36', year: 1990 },
  { key: 'faria-1996', authors: 'Faria P, Beckwith JB, Mishra K, et al.', title: 'Focal versus diffuse anaplasia in Wilms tumor—new definitions with prognostic significance: a report from the National Wilms Tumor Study Group', source: 'Am J Surg Pathol. 1996;20(8):909-920', year: 1996 },
  { key: 'vujanic-2002', authors: 'Vujanić GM, Sandstedt B, Harms D, et al.', title: 'Revised International Society of Paediatric Oncology (SIOP) working classification of renal tumors of childhood', source: 'Med Pediatr Oncol. 2002;38(2):79-82', year: 2002 },
  { key: 'vujanic-2018', authors: 'Vujanić GM, Gessler M, Ooms AHAG, et al.', title: 'The UMBRELLA SIOP-RTSG 2016 Wilms tumour pathology and molecular biology protocol', source: 'Nat Rev Urol. 2018;15(11):693-701', year: 2018 },
  { key: 'gratias-2016', authors: 'Gratias EJ, Dome JS, Jennings LJ, et al.', title: "Association of chromosome 1q gain with inferior survival in favorable-histology Wilms tumor: a Children's Oncology Group study", source: 'J Clin Oncol. 2016;34(26):3189-3194', year: 2016 },
  { key: 'grundy-2005', authors: 'Grundy PE, Breslow NE, Li S, et al.', title: 'Loss of heterozygosity for chromosomes 1p and 16q is an adverse prognostic factor in favorable-histology Wilms tumor: a report from the National Wilms Tumor Study Group', source: 'J Clin Oncol. 2005;23(29):7312-7321', year: 2005 },
  { key: 'ueno-2015', authors: 'Ueno-Yokohata H, Okita H, Nakasato K, et al.', title: 'Consistent in-frame internal tandem duplications of BCOR characterize clear cell sarcoma of the kidney', source: 'Nat Genet. 2015;47(8):861-863', year: 2015 },
  { key: 'wegert-2018', authors: 'Wegert J, Vokuhl C, Collord G, et al.', title: 'Recurrent intragenic rearrangements of EGFR and BRAF in soft tissue tumors of infants', source: 'Nat Commun. 2018;9(1):2378', year: 2018 },
  { key: 'calderaro-2012', authors: 'Calderaro J, Moroch J, Pierron G, et al.', title: 'SMARCB1/INI1 inactivation in renal medullary carcinoma', source: 'Histopathology. 2012;61(3):428-435', year: 2012 },
  { key: 'argani-2005', authors: 'Argani P, Ladanyi M.', title: 'Translocation carcinomas of the kidney', source: 'Clin Lab Med. 2005;25(2):363-378', year: 2005 },

  // ── Liver ─────────────────────────────────────────────────────────────
  { key: 'lopez-terrada-2014', authors: 'López-Terrada D, Alaggio R, de Dávila MT, et al.', title: 'Towards an international pediatric liver tumor consensus classification: proceedings of the Los Angeles COG liver tumors symposium', source: 'Mod Pathol. 2014;27(3):472-491', year: 2014 },
  { key: 'meyers-2017', authors: 'Meyers RL, Maibach R, Hiyama E, et al.', title: "Risk-stratified staging in paediatric hepatoblastoma: a unified analysis from the Children's Hepatic tumors International Collaboration", source: 'Lancet Oncol. 2017;18(1):122-131', year: 2017 },
  { key: 'towbin-2018', authors: 'Towbin AJ, Meyers RL, Woodley H, et al.', title: '2017 PRETEXT: radiologic staging system for primary hepatic malignancies of childhood revised for the Paediatric Hepatic International Tumour Trial (PHITT)', source: 'Pediatr Radiol. 2018;48(4):536-554', year: 2018 },
  { key: 'blohm-1998', authors: 'Blohm ME, Vesterling-Hörner D, Calaminus G, Göbel U.', title: 'Alpha 1-fetoprotein (AFP) reference values in infants up to 2 years of age', source: 'Pediatr Hematol Oncol. 1998;15(2):135-142', year: 1998 },
  { key: 'honeyman-2014', authors: 'Honeyman JN, Simon EP, Robine N, et al.', title: 'Detection of a recurrent DNAJB1-PRKACA chimeric transcript in fibrolamellar hepatocellular carcinoma', source: 'Science. 2014;343(6174):1010-1014', year: 2014 },
  { key: 'knisely-2006', authors: 'Knisely AS, Strautnieks SS, Meier Y, et al.', title: 'Hepatocellular carcinoma in ten children under five years of age with bile salt export pump deficiency', source: 'Hepatology. 2006;44(2):478-486', year: 2006 },
  { key: 'north-2000', authors: 'North PE, Waner M, Mizeracki A, Mihm MC Jr.', title: 'GLUT1: a newly discovered immunohistochemical marker for juvenile hemangiomas', source: 'Hum Pathol. 2000;31(1):11-22', year: 2000 },
  { key: 'huang-2000', authors: 'Huang SA, Tu HM, Harney JW, et al.', title: 'Severe hypothyroidism caused by type 3 iodothyronine deiodinase in infantile hemangiomas', source: 'N Engl J Med. 2000;343(3):185-189', year: 2000 },
  { key: 'issva-2018', authors: 'International Society for the Study of Vascular Anomalies', title: 'ISSVA Classification of Vascular Anomalies', source: 'issva.org/classification', year: 2018, url: 'https://www.issva.org/classification', book: true },

  // ── Round cell sarcomas, soft tissue, bone ────────────────────────────
  { key: 'hung-2016', authors: 'Hung YP, Fletcher CDM, Hornick JL.', title: 'Evaluation of NKX2-2 expression in round cell sarcomas and other tumors with EWSR1 rearrangement: imperfect specificity for Ewing sarcoma', source: 'Mod Pathol. 2016;29(4):370-380', year: 2016, url: 'https://doi.org/10.1038/modpathol.2016.31' },
  { key: 'yoshida-2012', authors: 'Yoshida A, Sekine S, Tsuta K, et al.', title: 'NKX2.2 is a useful immunohistochemical marker for Ewing sarcoma', source: 'Am J Surg Pathol. 2012;36(7):993-999', year: 2012 },
  { key: 'antonescu-2017', authors: 'Antonescu CR, Owosho AA, Zhang L, et al.', title: 'Sarcomas with CIC-rearrangements are a distinct pathologic entity with aggressive outcome: a clinicopathologic and molecular study of 115 cases', source: 'Am J Surg Pathol. 2017;41(7):941-949', year: 2017 },
  { key: 'kao-2018', authors: 'Kao YC, Owosho AA, Sung YS, et al.', title: 'BCOR-CCNB3 fusion positive sarcomas: a clinicopathologic and molecular analysis of 36 cases with comparison to morphologic spectrum and clinical behavior of other round cell sarcomas', source: 'Am J Surg Pathol. 2018;42(5):604-615', year: 2018 },
  { key: 'grunewald-2018', authors: 'Grünewald TGP, Cidre-Aranaz F, Surdez D, et al.', title: 'Ewing sarcoma', source: 'Nat Rev Dis Primers. 2018;4(1):5', year: 2018 },
  { key: 'skapek-2019', authors: 'Skapek SX, Ferrari A, Gupta AA, et al.', title: 'Rhabdomyosarcoma', source: 'Nat Rev Dis Primers. 2019;5(1):1', year: 2019 },
  { key: 'skapek-2013', authors: 'Skapek SX, Anderson J, Barr FG, et al.', title: "PAX-FOXO1 fusion status drives unfavorable outcome for children with rhabdomyosarcoma: a children's oncology group report", source: 'Pediatr Blood Cancer. 2013;60(9):1411-1417', year: 2013 },
  { key: 'alaggio-2016', authors: 'Alaggio R, Zhang L, Sung YS, et al.', title: 'A molecular study of pediatric spindle and sclerosing rhabdomyosarcoma: identification of novel and recurrent VGLL2-related fusions in infantile cases', source: 'Am J Surg Pathol. 2016;40(2):224-235', year: 2016 },
  { key: 'gerald-1998', authors: 'Gerald WL, Ladanyi M, de Alava E, et al.', title: 'Clinical, pathologic, and molecular spectrum of tumors associated with t(11;22)(p13;q12): desmoplastic small round-cell tumor and its variants', source: 'J Clin Oncol. 1998;16(9):3028-3036', year: 1998 },
  { key: 'baranov-2020', authors: 'Baranov E, McBride MJ, Bellizzi AM, et al.', title: 'A novel SS18-SSX fusion-specific antibody for the diagnosis of synovial sarcoma', source: 'Am J Surg Pathol. 2020;44(7):922-933', year: 2020 },
  { key: 'hechtman-2017', authors: 'Hechtman JF, Benayed R, Hyman DM, et al.', title: 'Pan-Trk immunohistochemistry is an efficient and reliable screen for the detection of NTRK fusions', source: 'Am J Surg Pathol. 2017;41(11):1547-1551', year: 2017 },
  { key: 'laetsch-2018', authors: 'Laetsch TW, DuBois SG, Mascarenhas L, et al.', title: 'Larotrectinib for paediatric solid tumours harbouring NTRK gene fusions: phase 1 results from a multicentre, open-label, phase 1/2 study', source: 'Lancet Oncol. 2018;19(5):705-714', year: 2018 },
  { key: 'davis-2018', authors: 'Davis JL, Lockwood CM, Albert CM, et al.', title: 'Infantile NTRK-associated mesenchymal tumors', source: 'Pediatr Dev Pathol. 2018;21(1):68-78', year: 2018 },
  { key: 'park-2016', authors: 'Park JY, Cohen C, Lopez D, Ramos E, Wagenfuehr J, Rakheja D.', title: 'EGFR exon 20 insertion/duplication mutations characterize fibrous hamartoma of infancy', source: 'Am J Surg Pathol. 2016;40(12):1713-1718', year: 2016 },
  { key: 'martignetti-2013', authors: 'Martignetti JA, Tian L, Li D, et al.', title: 'Mutations in PDGFRB cause autosomal-dominant infantile myofibromatosis', source: 'Am J Hum Genet. 2013;92(6):1001-1007', year: 2013 },
  { key: 'hibbard-2000', authors: 'Hibbard MK, Kozakewich HP, Dal Cin P, et al.', title: 'PLAG1 fusion oncogenes in lipoblastoma', source: 'Cancer Res. 2000;60(17):4869-4872', year: 2000 },
  { key: 'coffin-2007', authors: 'Coffin CM, Hornick JL, Fletcher CD.', title: 'Inflammatory myofibroblastic tumor: comparison of clinicopathologic, histologic, and immunohistochemical features including ALK expression in atypical and aggressive cases', source: 'Am J Surg Pathol. 2007;31(4):509-520', year: 2007 },
  { key: 'rosen-1982', authors: 'Rosen G, Caparros B, Huvos AG, et al.', title: 'Preoperative chemotherapy for osteogenic sarcoma: selection of postoperative adjuvant chemotherapy based on the response of the primary tumor to preoperative chemotherapy', source: 'Cancer. 1982;49(6):1221-1230', year: 1982 },
  { key: 'bielack-2002', authors: 'Bielack SS, Kempf-Bielack B, Delling G, et al.', title: 'Prognostic factors in high-grade osteosarcoma of the extremities or trunk: an analysis of 1,702 patients treated on neoadjuvant cooperative osteosarcoma study group protocols', source: 'J Clin Oncol. 2002;20(3):776-790', year: 2002 },
  { key: 'behjati-2013', authors: 'Behjati S, Tarpey PS, Presneau N, et al.', title: 'Distinct H3F3A and H3F3B driver mutations define chondroblastoma and giant cell tumor of bone', source: 'Nat Genet. 2013;45(12):1479-1482', year: 2013 },
  { key: 'baumhoer-2019', authors: 'Baumhoer D, Kovac M, Sperveslage J, et al.', title: 'Activating mutations in the MAP-kinase pathway define non-ossifying fibroma of bone', source: 'J Pathol. 2019;248(1):116-122', year: 2019 },
  { key: 'fittall-2018', authors: 'Fittall MW, Mifsud W, Pillay N, et al.', title: 'Recurrent rearrangements of FOS and FOSB define osteoblastoma', source: 'Nat Commun. 2018;9(1):2150', year: 2018 },
  { key: 'allen-2018', authors: 'Allen CE, Merad M, McClain KL.', title: 'Langerhans-cell histiocytosis', source: 'N Engl J Med. 2018;379(9):856-868', year: 2018 },
  { key: 'emile-2016', authors: 'Emile JF, Abla O, Fraitag S, et al.', title: 'Revised classification of histiocytoses and neoplasms of the macrophage-dendritic cell lineages', source: 'Blood. 2016;127(22):2672-2681', year: 2016 },

  // ── CNS ───────────────────────────────────────────────────────────────
  { key: 'ellison-2011', authors: 'Ellison DW, Dalton J, Kocak M, et al.', title: 'Medulloblastoma: clinicopathological correlates of SHH, WNT, and non-SHH/WNT molecular subgroups', source: 'Acta Neuropathol. 2011;121(3):381-396', year: 2011 },
  { key: 'northcott-2019', authors: 'Northcott PA, Robinson GW, Kratz CP, et al.', title: 'Medulloblastoma', source: 'Nat Rev Dis Primers. 2019;5(1):11', year: 2019 },
  { key: 'pajtler-2015', authors: 'Pajtler KW, Witt H, Sill M, et al.', title: 'Molecular classification of ependymal tumors across all CNS compartments, histopathological grades, and age groups', source: 'Cancer Cell. 2015;27(5):728-743', year: 2015 },
  { key: 'capper-2018', authors: 'Capper D, Jones DTW, Sill M, et al.', title: 'DNA methylation-based classification of central nervous system tumours', source: 'Nature. 2018;555(7697):469-474', year: 2018 },

  // ── Germ cell, gonadal ────────────────────────────────────────────────
  { key: 'norris-1976', authors: 'Norris HJ, Zirkin HJ, Benson WL.', title: 'Immature (malignant) teratoma of the ovary: a clinical and pathologic study of 58 cases', source: 'Cancer. 1976;37(5):2359-2372', year: 1976 },
  { key: 'altman-1974', authors: 'Altman RP, Randolph JG, Lilly JR.', title: 'Sacrococcygeal teratoma: American Academy of Pediatrics Surgical Section Survey-1973', source: 'J Pediatr Surg. 1974;9(3):389-398', year: 1974 },
  { key: 'pohl-2004', authors: 'Pohl HG, Shukla AR, Metcalf PD, et al.', title: 'Prepubertal testis tumors: actual prevalence rate of histological types', source: 'J Urol. 2004;172(6 Pt 1):2370-2372', year: 2004 },
  { key: 'young-1984', authors: 'Young RH, Dickersin GR, Scully RE.', title: 'Juvenile granulosa cell tumor of the ovary. A clinicopathological analysis of 125 cases', source: 'Am J Surg Pathol. 1984;8(8):575-596', year: 1984 },

  // ── Predisposition, endocrine, GI ─────────────────────────────────────
  { key: 'brodeur-2017', authors: 'Brodeur GM, Nichols KE, Plon SE, Schiffman JD, Malkin D.', title: 'Pediatric cancer predisposition and surveillance: an overview, and a tribute to Alfred G. Knudson Jr', source: 'Clin Cancer Res. 2017;23(11):e1-e5', year: 2017 },
  { key: 'schultz-2018', authors: 'Schultz KAP, Williams GM, Kamihara J, et al.', title: 'DICER1 and associated conditions: identification of at-risk individuals and recommended surveillance strategies', source: 'Clin Cancer Res. 2018;24(10):2251-2261', year: 2018 },
  { key: 'kratz-2017', authors: 'Kratz CP, Achatz MI, Brugières L, et al.', title: 'Cancer screening recommendations for individuals with Li-Fraumeni syndrome', source: 'Clin Cancer Res. 2017;23(11):e38-e45', year: 2017 },
  { key: 'foulkes-2017', authors: 'Foulkes WD, Kamihara J, Evans DGR, et al.', title: 'Cancer surveillance in Gorlin syndrome and rhabdoid tumor predisposition syndrome', source: 'Clin Cancer Res. 2017;23(12):e62-e67', year: 2017 },
  { key: 'tabori-2017', authors: 'Tabori U, Hansford JR, Achatz MI, et al.', title: 'Clinical management and tumor surveillance recommendations of inherited mismatch repair deficiency in childhood', source: 'Clin Cancer Res. 2017;23(11):e32-e37', year: 2017 },
  { key: 'kalish-2017', authors: 'Kalish JM, Doros L, Helman LJ, et al.', title: 'Surveillance recommendations for children with overgrowth syndromes and predisposition to Wilms tumors and hepatoblastoma', source: 'Clin Cancer Res. 2017;23(13):e115-e122', year: 2017 },
  { key: 'ribeiro-2001', authors: 'Ribeiro RC, Sandrini F, Figueiredo B, et al.', title: 'An inherited p53 mutation that contributes in a tissue-specific manner to pediatric adrenal cortical carcinoma', source: 'Proc Natl Acad Sci U S A. 2001;98(16):9330-9335', year: 2001 },
  { key: 'wieneke-2003', authors: 'Wieneke JA, Thompson LD, Heffess CS.', title: 'Adrenal cortical neoplasms in the pediatric population: a clinicopathologic and immunophenotypic analysis of 83 patients', source: 'Am J Surg Pathol. 2003;27(7):867-881', year: 2003 },
  { key: 'francis-2015', authors: 'Francis GL, Waguespack SG, Bauer AJ, et al.', title: 'Management guidelines for children with thyroid nodules and differentiated thyroid cancer', source: 'Thyroid. 2015;25(7):716-759', year: 2015 },
  { key: 'franco-2022', authors: 'Franco AT, Ricarte-Filho JC, Isaza A, et al.', title: 'Fusion oncogenes are associated with increased metastatic capacity and persistent disease in pediatric thyroid cancers', source: 'J Clin Oncol. 2022;40(10):1081-1090', year: 2022 },
  { key: 'dellon-2018', authors: 'Dellon ES, Liacouras CA, Molina-Infante J, et al.', title: 'Updated international consensus diagnostic criteria for eosinophilic esophagitis: proceedings of the AGREE conference', source: 'Gastroenterology. 2018;155(4):1022-1033.e10', year: 2018 },
  { key: 'levine-2014', authors: 'Levine A, Koletzko S, Turner D, et al.', title: 'ESPGHAN revised Porto criteria for the diagnosis of inflammatory bowel disease in children and adolescents', source: 'J Pediatr Gastroenterol Nutr. 2014;58(6):795-806', year: 2014 },
  { key: 'uhlig-2014', authors: 'Uhlig HH, Schwerd T, Koletzko S, et al.', title: 'The diagnostic approach to monogenic very early onset inflammatory bowel disease', source: 'Gastroenterology. 2014;147(5):990-1007.e3', year: 2014 },
  { key: 'cohen-2019', authors: 'Cohen S, Hyer W, Mas E, et al.', title: 'Management of juvenile polyposis syndrome in children and adolescents: a position paper from the ESPGHAN Polyposis Working Group', source: 'J Pediatr Gastroenterol Nutr. 2019;68(3):453-462', year: 2019 },
  { key: 'husby-2020', authors: 'Husby S, Koletzko S, Korponay-Szabó I, et al.', title: 'European Society Paediatric Gastroenterology, Hepatology and Nutrition guidelines for diagnosing coeliac disease 2020', source: 'J Pediatr Gastroenterol Nutr. 2020;70(1):141-156', year: 2020 },

  { key: 'zhang-2015', authors: 'Zhang J, Walsh MF, Wu G, et al.', title: 'Germline mutations in predisposition genes in pediatric cancer', source: 'N Engl J Med. 2015;373(24):2336-2346', year: 2015 },
  { key: 'ackermann-2018', authors: 'Ackermann S, Cartolano M, Hero B, et al.', title: 'A mechanistic classification of clinical phenotypes in neuroblastoma', source: 'Science. 2018;362(6419):1165-1170', year: 2018 },
  { key: 'christison-2007', authors: 'Christison-Lagay ER, Burrows PE, Alomari A, et al.', title: 'Hepatic hemangiomas: subtype classification and development of a clinical practice algorithm and registry', source: 'J Pediatr Surg. 2007;42(1):62-67', year: 2007 },
  { key: 'hettmer-2014', authors: 'Hettmer S, Archer NM, Somers GR, et al.', title: 'Anaplastic rhabdomyosarcoma in TP53 germline mutation carriers', source: 'Cancer. 2014;120(7):1068-1075', year: 2014 },
  { key: 'waszak-2020', authors: 'Waszak SM, Robinson GW, Gudenas BL, et al.', title: 'Germline Elongator mutations in Sonic Hedgehog medulloblastoma', source: 'Nature. 2020;580(7803):396-401', year: 2020 },
  { key: 'katzenstein-2019', authors: 'Katzenstein HM, Langham MR, Malogolowkin MH, et al.', title: "Minimal adjuvant chemotherapy for children with hepatoblastoma resected at diagnosis (AHEP0731): a Children's Oncology Group, multicentre, phase 3 trial", source: 'Lancet Oncol. 2019;20(5):719-727', year: 2019 },

  // ── Hematopathology ───────────────────────────────────────────────────
  { key: 'henter-2007', authors: 'Henter JI, Horne A, Aricó M, et al.', title: 'HLH-2004: diagnostic and therapeutic guidelines for hemophagocytic lymphohistiocytosis', source: 'Pediatr Blood Cancer. 2007;48(2):124-131', year: 2007 },
  { key: 'roberts-2014', authors: 'Roberts I, Izraeli S.', title: 'Haematopoietic development and leukaemia in Down syndrome', source: 'Br J Haematol. 2014;167(5):587-599', year: 2014 },
  { key: 'holmfeldt-2013', authors: 'Holmfeldt L, Wei L, Diaz-Flores E, et al.', title: 'The genomic landscape of hypodiploid acute lymphoblastic leukemia', source: 'Nat Genet. 2013;45(3):242-252', year: 2013 },
  { key: 'pui-2015', authors: 'Pui CH, Yang JJ, Hunger SP, et al.', title: 'Childhood acute lymphoblastic leukemia: progress through collaboration', source: 'J Clin Oncol. 2015;33(27):2938-2948', year: 2015 },
]

export const references: Record<string, Ref> = Object.fromEntries(list.map((r) => [r.key, r]))
export const referenceList = list

export function refUrl(ref: Ref): string {
  if (ref.url) return ref.url
  return `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(`"${ref.title}"`)}`
}

export function refShort(ref: Ref): string {
  if (ref.book) return ref.key.startsWith('who') ? `WHO ${ref.year}` : `${ref.authors.split(/[;,]/)[0]} ${ref.year}`
  const first = ref.authors.split(/[ ,]/)[0]
  return `${first} ${ref.year}`
}

export function refCitation(ref: Ref): string {
  return `${ref.authors} ${ref.title}. ${ref.source}${ref.book ? `; ${ref.year}` : ''}.`
}
