import type { ModuleContent } from '../types'
import { compare, danger, entity, figure, keyPoint, p, pearl, pitfall, section, table, ul } from '../dsl'

const content: ModuleContent = {
  objectives: [
    'Separate prepubertal-type from postpubertal (GCNIS-derived) germ cell tumors and explain why it matters.',
    'Diagnose yolk sac tumor, teratoma (including immature teratoma grading) and mixed tumors with an appropriate IHC panel.',
    'Manage the pathology of sacrococcygeal teratoma and recognize malignant recurrence.',
    'Recognize the pediatric sex cord–stromal tumors and the DSD-related gonadoblastoma.',
  ],
  mustKnow: [
    'Prepubertal-type testicular teratoma and yolk sac tumor arise without GCNIS; postpubertal tumors arise from GCNIS and behave like adult germ cell tumors [@who-umg].',
    'Prepubertal teratoma of the testis is benign; postpubertal-type teratoma is malignant (metastatic potential) even when it looks mature.',
    'Yolk sac tumor: SALL4+, glypican-3+, AFP+ (variable), HNF1B+, keratin+; OCT4− and usually CD30−. Schiller–Duval bodies are present only in some.',
    'Interpret serum AFP against age-specific norms — it is physiologically very high at birth and falls over the first year [@blohm-1998].',
    'Immature teratoma is graded by the amount of immature neuroepithelium; WHO recommends a two-tier (low/high) system derived from Norris grades [@norris-1976].',
    'Sacrococcygeal teratoma is the most common neonatal tumor; always remove the coccyx; recurrence is often yolk sac tumor heralded by rising AFP [@altman-1974].',
    'Juvenile granulosa cell tumor is the most common testicular tumor in the first months of life and causes isosexual precocity in girls; it lacks the FOXL2 mutation of the adult type.',
    'Sertoli–Leydig cell tumor in a girl or young woman → test for DICER1 [@schultz-2018].',
  ],
  sections: [
    section(
      'framework',
      'The framework: prepubertal vs postpubertal types',
      [
        compare(
          { title: 'Prepubertal type (non-GCNIS)', tone: 'primary', points: ['Teratoma and yolk sac tumor of infants and young children', 'No GCNIS in adjacent tubules; no i(12p)', 'Teratoma is benign; YST is malignant but chemosensitive'] },
          { title: 'Postpubertal type (GCNIS-derived)', tone: 'accent', points: ['Seminoma, embryonal carcinoma, YST, choriocarcinoma, teratoma, mixed tumors', 'GCNIS in adjacent tubules; 12p gain/i(12p)', 'Postpubertal teratoma can metastasize'] },
        ),
        table(
          ['Marker', 'Seminoma / germinoma / dysgerminoma', 'Embryonal carcinoma', 'Yolk sac tumor', 'Choriocarcinoma', 'Teratoma'],
          [
            ['SALL4', '+', '+', '+', '± (cytotrophoblast)', '± (immature/enteric elements)'],
            ['OCT4 (POU5F1)', '+', '+', '−', '−', '−'],
            ['SOX17 / CD117 / D2-40', '+', '−', '−', '−', '−'],
            ['SOX2 / CD30', '−', '+', '− / usually −', '−', '± (SOX2 in neural tissue)'],
            ['Glypican-3 / AFP / HNF1B', '−', '−', '+', 'glypican-3 ±', '± (enteric/hepatoid)'],
            ['hCG / GATA3', 'scattered syncytiotrophoblasts', '−', '−', '+', '−'],
            ['Keratin', '− / weak', '+', '+', '+', '+ (epithelia)'],
          ],
          'PLAP has been replaced by more specific markers.',
        ),
      ],
      ['GCNIS', 'prepubertal', 'postpubertal', 'SALL4', 'OCT4', 'SOX17', 'glypican-3'],
    ),
    section(
      'yst',
      'Yolk sac tumor',
      [
        figure('schiller-duval'),
        entity({
          name: 'Yolk sac tumor',
          tags: ['Most common malignant pediatric GCT', 'AFP-secreting'],
          rows: [
            ['Patterns', 'Reticular/microcystic (commonest), endodermal sinus (Schiller–Duval bodies), solid, glandular-alveolar, papillary, hepatoid, enteric, polyvesicular vitelline; hyaline globules.'],
            ['IHC', 'SALL4, glypican-3, AFP (variable), HNF1B, keratin; OCT4 and CD30 negative (helps vs embryonal carcinoma).'],
            ['Sites in children', 'Testis (< 3 years), sacrococcygeal region, ovary (adolescents), vagina (infants), mediastinum, CNS.'],
            ['Follow-up', 'Serum AFP, interpreted against age-specific reference values [@blohm-1998].'],
          ],
        }),
        pitfall('Solid yolk sac tumor mimics seminoma/germinoma and embryonal carcinoma; hepatoid YST mimics hepatocellular carcinoma or hepatoblastoma. Glypican-3/SALL4 with OCT4 negativity resolves it.'),
      ],
      ['yolk sac tumor', 'Schiller-Duval', 'AFP', 'endodermal sinus tumor'],
    ),
    section(
      'teratoma',
      'Teratomas',
      [
        ul(
          '**Mature teratoma**: differentiated tissues of two or three germ layers (skin and adnexa, glia, respiratory and enteric epithelium, cartilage, bone, fat).',
          '**Immature teratoma**: contains immature embryonic tissues, almost always primitive neuroepithelium (rosettes and tubules). Grade by the quantity of immature neuroepithelium: Norris grade 1 (≤ 1 low-power field per slide) is low grade; grades 2–3 are high grade [@norris-1976].',
          '**Teratoma with somatic-type malignancy**: a non-germ-cell malignancy (e.g. sarcoma, PNET-like tumor) arising within teratoma.',
          '**Gliomatosis peritonei**: mature glial implants on the peritoneum with ovarian immature teratoma — benign and often of host origin; does not upstage.',
        ),
        keyPoint('In children with completely resected ovarian or extragonadal immature teratoma, surgery with observation is standard. Report any yolk sac tumor component separately — it is the element that changes management.'),
      ],
      ['teratoma', 'immature teratoma', 'Norris', 'gliomatosis peritonei', 'somatic-type malignancy'],
    ),
    section(
      'sct',
      'Sacrococcygeal teratoma',
      [
        entity({
          name: 'Sacrococcygeal teratoma',
          tags: ['Most common neonatal tumor', 'Female predominance', 'Altman types I–IV'],
          rows: [
            ['Altman type', 'I: predominantly external; II: external with significant pelvic extension; III: apparent externally but mainly pelvic/abdominal; IV: entirely presacral (no external component) [@altman-1974].'],
            ['Histology', 'Mostly mature or immature teratoma in neonates; risk of malignant (yolk sac) elements rises with age at diagnosis and with type IV (late detection).'],
            ['Surgery', 'Complete excision with the coccyx — leaving it behind is the main cause of recurrence.'],
            ['Follow-up', 'AFP surveillance; recurrences are often yolk sac tumor.'],
            ['Fetal disease', 'Large vascular tumors cause high-output cardiac failure and hydrops.'],
          ],
        }),
      ],
      ['sacrococcygeal teratoma', 'Altman', 'coccyx'],
    ),
    section(
      'testis',
      'Testicular tumors in children',
      [
        table(
          ['Age', 'Tumors', 'Notes'],
          [
            ['First months', 'Juvenile granulosa cell tumor', 'Follicles with mucin, solid areas; benign'],
            ['Infancy to ~3 years', 'Prepubertal-type teratoma, epidermoid/dermoid cyst, prepubertal-type yolk sac tumor', 'In referral series teratoma (~half) outnumbers yolk sac tumor (~15%); many tumors are benign — favor testis-sparing surgery [@pohl-2004]'],
            ['School age', 'Leydig cell tumor (precocious puberty), sex cord–stromal tumors', 'Large-cell calcifying Sertoli cell tumor → Carney complex; intratubular large cell hyalinizing Sertoli neoplasia → Peutz–Jeghers'],
            ['Adolescence', 'Postpubertal GCTs: mixed tumors, embryonal carcinoma, seminoma', 'GCNIS present; staging and markers as in adults'],
          ],
        ),
        pitfall('OCT4-positive gonocytes normally persist in the infant testis during the first year. Do not diagnose GCNIS in a young infant (or in delayed maturation in DSD) without careful morphologic and age context.'),
        p('Paratesticular rhabdomyosarcoma (often spindle cell or embryonal) is a key differential of an intrascrotal mass — see [Soft tissue](/soft-tissue#rms).'),
      ],
      ['testis', 'testicular tumor', 'juvenile granulosa cell tumor', 'Leydig', 'paratesticular'],
    ),
    section(
      'ovary',
      'Ovarian tumors in children and adolescents',
      [
        table(
          ['Tumor', 'Typical patient', 'Pearl'],
          [
            ['Mature cystic teratoma', 'Any age; commonest ovarian neoplasm of childhood', 'Torsion is a common presentation'],
            ['Dysgerminoma', 'Adolescents', 'Most common malignant ovarian GCT; may arise in dysgenetic gonads with gonadoblastoma; LDH raised'],
            ['Yolk sac tumor', 'Adolescents and young women', 'AFP; aggressive but chemosensitive'],
            ['Immature teratoma', 'Adolescents', 'Grade; report YST foci; gliomatosis peritonei'],
            ['Mixed germ cell tumor', 'Adolescents', 'Report each component and its proportion'],
            ['Juvenile granulosa cell tumor', 'Prepubertal girls (isosexual precocity), adolescents', 'Follicles with basophilic/eosinophilic secretions, luteinized cells; no grooves or Call–Exner bodies; AKT1/GNAS, not FOXL2; Ollier/Maffucci association [@young-1984]'],
            ['Sertoli–Leydig cell tumor', 'Adolescents and young women; virilization', 'Moderately/poorly differentiated, retiform or heterologous elements → DICER1 (somatic ± germline) [@schultz-2018]'],
            ['Sclerosing stromal tumor', 'Adolescents/young women', 'Pseudolobules, hemangiopericytoma-like vessels; FHL2::GLI2'],
          ],
        ),
      ],
      ['ovary', 'dysgerminoma', 'juvenile granulosa cell tumor', 'Sertoli-Leydig', 'DICER1'],
    ),
    section(
      'sex-cord',
      'Gonadoblastoma and DSD',
      [
        ul(
          'Gonadoblastoma: nests of germ cells mixed with sex cord cells and basement-membrane material in dysgenetic gonads of patients with Y-chromosome material (e.g. 46,XY gonadal dysgenesis, 45,X/46,XY mosaicism).',
          'It is an in situ lesion that can progress to dysgerminoma/germinoma or other GCTs; prophylactic gonadectomy is often recommended.',
          'Undifferentiated gonadal tissue and delayed germ cell maturation in DSD complicate “GCNIS” calls — combine OCT4, SOX17/SOX9 (sex cord), TSPY and age.',
        ),
      ],
      ['gonadoblastoma', 'DSD', 'TSPY', 'dysgenetic gonad'],
    ),
    section(
      'extragonadal',
      'Extragonadal germ cell tumors',
      [
        ul(
          '**CNS**: pineal and suprasellar (sometimes both — bifocal) germinomas in adolescents, especially boys; non-germinomatous tumors secrete AFP/hCG.',
          '**Mediastinum**: teratoma in infants; malignant GCTs in adolescent boys, associated with Klinefelter syndrome. Mediastinal nonseminomatous GCTs can be followed by hematologic malignancies (e.g. acute megakaryoblastic leukemia) sharing i(12p).',
          '**Vagina** (infants): yolk sac tumor — differentiate from botryoid RMS.',
        ),
        danger('Interpret AFP in infants using age-specific reference ranges; a “high” AFP may be physiologic in the first months of life [@blohm-1998].'),
        pearl('In any mixed tumor, quantify each component — protocols and prognosis depend on the YST and choriocarcinoma fractions.'),
      ],
      ['germinoma', 'mediastinal germ cell tumor', 'Klinefelter', 'vaginal yolk sac tumor'],
    ),
  ],
  refs: ['who-peds', 'who-umg', 'who-fg'],
}

export default content
