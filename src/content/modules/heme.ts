import type { ModuleContent } from '../types'
import { compare, defs, entity, keyPoint, p, pearl, pitfall, section, table, ul } from '../dsl'

const content: ModuleContent = {
  objectives: [
    'Recognize the lymphomas that dominate childhood and the tests that confirm them.',
    'Separate lymphoblastic lymphoma from its thymic and round-cell-sarcoma mimics.',
    'Know the genetic risk groups of pediatric ALL and AML and the Down syndrome–related myeloid disorders.',
    'Diagnose LCH, HLH and the pediatric-specific nodal lymphomas without over- or under-calling.',
  ],
  mustKnow: [
    'Acute lymphoblastic leukemia is the most common childhood cancer; pediatric non-Hodgkin lymphomas are almost all high grade (Burkitt, lymphoblastic, large B-cell, ALCL).',
    'Lymphoblastic lymphoma can be CD45 weak/negative and CD99+ — TdT, CD34 and lineage markers (CD3, CD79a, PAX5) decide.',
    'B-ALL favorable genetics: high hyperdiploidy, ETV6::RUNX1. Unfavorable: KMT2A rearrangement (infants), hypodiploidy, BCR::ABL1 and BCR::ABL1-like, iAMP21, TCF3::HLF [@alaggio-2022].',
    'Low-hypodiploid ALL is frequently associated with germline TP53 (Li–Fraumeni) [@holmfeldt-2013].',
    'Burkitt lymphoma: medium-sized cells, starry sky, CD10+/BCL6+/BCL2−, Ki-67 ≈ 100%, MYC rearrangement.',
    'ALK-positive ALCL: hallmark cells, strong CD30, ALK (NPM1::ALK gives nuclear + cytoplasmic staining), loss of T-cell antigens.',
    'Down syndrome: transient abnormal myelopoiesis in ~10% of newborns (GATA1 mutation); about one in five progress to myeloid leukemia of Down syndrome by age 4 [@roberts-2014].',
    'HLH-2004: 5 of 8 criteria (or a molecular diagnosis) — hemophagocytosis is neither necessary nor sufficient [@henter-2007].',
    'Hematogones (normal B-cell precursors) are abundant in young children and regenerating marrow — do not mistake them for residual ALL.',
  ],
  sections: [
    section(
      'overview',
      'The pediatric hematopathology landscape',
      [
        table(
          ['Group', 'Main entities'],
          [
            ['Leukemia', 'B-ALL (most), T-ALL, AML (including infant KMT2A-rearranged, Down syndrome–related), JMML, CML (rare)'],
            ['Non-Hodgkin lymphoma', 'Burkitt, lymphoblastic (T > B), diffuse large B-cell / primary mediastinal LBCL, ALK+ ALCL, pediatric-type follicular and nodal marginal zone lymphoma'],
            ['Hodgkin lymphoma', 'Classic (nodular sclerosis in adolescents), nodular lymphocyte predominant'],
            ['Histiocytic', 'LCH, JXG, Rosai–Dorfman, HLH'],
          ],
        ),
      ],
      ['pediatric leukemia', 'lymphoma', 'classification'],
    ),
    section(
      'lymphoblastic',
      'Lymphoblastic leukemia/lymphoma',
      [
        entity({
          name: 'Lymphoblastic lymphoma / leukemia',
          tags: ['T-LBL: anterior mediastinum, adolescent boys', 'B-LBL: skin, bone, nodes'],
          rows: [
            ['Morphology', 'Medium cells with fine “dusty” chromatin, scant cytoplasm, convoluted nuclei; single-file and starry-sky patterns can occur.'],
            ['IHC', 'TdT and CD34 (immaturity); T: CD3 (cytoplasmic), CD1a, CD7, CD99; B: CD79a, PAX5, CD19, CD10. CD45 may be weak or negative.'],
            ['Genetics (B-ALL)', 'Favorable: high hyperdiploidy (51–67 chromosomes), ETV6::RUNX1. Unfavorable: KMT2A-r, hypodiploidy, BCR::ABL1 (TKI-treated), BCR::ABL1-like, iAMP21, TCF3::HLF. Newer classes: DUX4-, ZNF384-, PAX5-altered [@alaggio-2022; @arber-2022].'],
            ['Key prognostic factor', 'Measurable residual disease (flow or NGS) after induction [@pui-2015].'],
          ],
        }),
        pitfall([
          'CD99+ / CD45-negative lymphoblastic lymphoma is the classic Ewing sarcoma mimic: stain TdT.',
          'Normal thymus and thymoma are full of TdT+ CD1a+ thymocytes; a keratin-positive epithelial network and mixed maturation argue against T-LBL.',
          'Low-hypodiploid ALL → germline TP53 testing [@holmfeldt-2013].',
        ]),
      ],
      ['lymphoblastic lymphoma', 'ALL', 'TdT', 'ETV6::RUNX1', 'hyperdiploidy', 'KMT2A', 'Ph-like', 'MRD'],
    ),
    section(
      'burkitt',
      'Burkitt lymphoma and its look-alikes',
      [
        entity({
          name: 'Burkitt lymphoma',
          tags: ['Ileocecal mass (sporadic)', 'Jaw (endemic)', 'MYC'],
          rows: [
            ['Morphology', 'Monotonous medium-sized cells with squared-off nuclei, basophilic vacuolated cytoplasm, very high mitotic and apoptotic rates; starry-sky macrophages.'],
            ['Immunophenotype', 'CD20+, CD10+, BCL6+, BCL2 negative or weak, TdT−, Ki-67 ≈ 100%.'],
            ['Genetics', 'IG::MYC — t(8;14) in most, t(2;8) or t(8;22) in the rest; WHO-HAEM5 subtypes by EBV status [@alaggio-2022].'],
          ],
        }),
        compare(
          { title: 'High-grade B-cell lymphoma with 11q aberration', tone: 'primary', points: ['Burkitt-like morphology but no MYC rearrangement', '11q proximal gain / telomeric loss', 'Called “Burkitt-like lymphoma with 11q aberration” in the ICC'] },
          { title: 'Diffuse large B-cell lymphoma', tone: 'neutral', points: ['Larger, more pleomorphic cells', 'Ki-67 high but < Burkitt; variable BCL2', 'In children mostly germinal-center type; consider large B-cell lymphoma with IRF4 rearrangement in Waldeyer ring/head and neck'] },
        ),
      ],
      ['Burkitt', 'MYC', 'starry sky', '11q', 'DLBCL', 'IRF4'],
    ),
    section(
      'hodgkin',
      'Hodgkin lymphoma',
      [
        table(
          ['Type', 'Key cells and immunophenotype', 'Notes'],
          [
            ['Classic HL (nodular sclerosis)', 'Hodgkin/Reed–Sternberg and lacunar cells: CD30+, CD15+, PAX5 weak, CD45−, MUM1+', 'Most common in adolescents; anterior mediastinal mass'],
            ['Classic HL (mixed cellularity)', 'As above; often EBV+', 'Younger children in some regions'],
            ['Nodular lymphocyte predominant', 'LP (“popcorn”) cells: CD20+, CD45+, OCT2+, BOB1+, CD30 usually −; PD1+ T-cell rosettes', 'Called nodular lymphocyte predominant B-cell lymphoma in the ICC; WHO-HAEM5 keeps the Hodgkin name [@alaggio-2022]'],
          ],
        ),
        pearl('Progressive transformation of germinal centers in an adolescent lymph node can mimic or precede NLPHL — look for LP cells and the nodular B-cell meshwork.'),
      ],
      ['Hodgkin', 'Reed-Sternberg', 'NLPHL', 'CD30', 'CD15'],
    ),
    section(
      'alcl',
      'Anaplastic large cell lymphoma',
      [
        entity({
          name: 'ALK-positive anaplastic large cell lymphoma',
          tags: ['Children/young adults', 'Nodes, skin, bone, soft tissue'],
          rows: [
            ['Morphology', 'Hallmark cells (horseshoe/kidney-shaped nuclei, eosinophilic Golgi region); sinusoidal spread; patterns: common, lymphohistiocytic, small cell, Hodgkin-like.'],
            ['Immunophenotype', 'Strong uniform CD30 (membrane + Golgi), ALK+, EMA+, cytotoxic markers (TIA1, granzyme B, perforin); frequent loss of CD3 and other T-cell antigens.'],
            ['Genetics', 'NPM1::ALK (nuclear and cytoplasmic ALK); variant partners give cytoplasmic-only ALK.'],
            ['Pitfall', 'The small-cell and lymphohistiocytic patterns look reactive — CD30 and ALK highlight the scattered neoplastic cells.'],
          ],
        }),
      ],
      ['ALCL', 'ALK', 'NPM1', 'CD30', 'hallmark cells'],
    ),
    section(
      'pediatric-type',
      'Pediatric-type nodal lymphomas',
      [
        defs(
          ['Pediatric-type follicular lymphoma', 'Adolescent/young adult males; head and neck nodes; large expansile follicles of blastoid cells; CD10+, BCL2 negative/weak, no BCL2 rearrangement, high Ki-67; localized disease cured by excision.'],
          ['Pediatric nodal marginal zone lymphoma', 'Young males; localized head and neck nodes; excellent prognosis.'],
          ['Large B-cell lymphoma with IRF4 rearrangement', 'Waldeyer ring/cervical nodes in children; MUM1 strong; favorable.'],
          ['EBV-positive T/NK lymphoproliferative diseases of childhood', 'Systemic chronic active EBV and related disorders; may present with HLH.'],
        ),
        pitfall('Florid follicular hyperplasia is the rule in pediatric lymph nodes. Pediatric-type follicular lymphoma requires architectural effacement by expansile follicles with blastoid cells and monotypic or clonal support.'),
      ],
      ['pediatric-type follicular lymphoma', 'marginal zone', 'IRF4'],
    ),
    section(
      'myeloid',
      'Myeloid neoplasms in children',
      [
        table(
          ['Entity', 'Key points'],
          [
            ['AML with KMT2A rearrangement', 'Infants; monocytic; poor prognosis'],
            ['Core-binding-factor AML', 'RUNX1::RUNX1T1 and CBFB::MYH11 — favorable'],
            ['NUP98-rearranged AML', 'NUP98::NSD1 (with FLT3-ITD) and NUP98::KDM5A (megakaryoblastic) — adverse'],
            ['CBFA2T3::GLIS2 AML', 'Infant megakaryoblastic leukemia without Down syndrome; adverse'],
            ['Transient abnormal myelopoiesis', 'Newborns with Down syndrome (~10%); GATA1 mutation; usually resolves [@roberts-2014]'],
            ['Myeloid leukemia associated with Down syndrome', 'Usually megakaryoblastic before age 4; GATA1 plus cohesin/RAS lesions; favorable with reduced-intensity therapy'],
            ['Juvenile myelomonocytic leukemia', 'Monocytosis, splenomegaly, raised HbF; RAS-pathway mutations (PTPN11, NRAS, KRAS, NF1, CBL)'],
            ['Pediatric MDS', 'Refractory cytopenia of childhood (often hypocellular); germline GATA2, SAMD9/SAMD9L; monosomy 7'],
          ],
          'WHO-HAEM5 and ICC terminology [@khoury-2022; @arber-2022].',
        ),
      ],
      ['AML', 'Down syndrome', 'TAM', 'GATA1', 'JMML', 'megakaryoblastic', 'MDS'],
    ),
    section(
      'myeloid-sarcoma',
      'Myeloid sarcoma',
      [
        p('Extramedullary masses of myeloblasts (orbit, skin, gums, nodes) can precede marrow disease. In children they are a classic small round cell mimic — add MPO, lysozyme, CD117, CD43 and CD68 to the panel when the morphology is primitive and eosinophilic myelocytes are present.'),
      ],
      ['myeloid sarcoma', 'chloroma', 'MPO'],
    ),
    section(
      'histiocytic',
      'Histiocytic disorders and HLH',
      [
        keyPoint([
          'Fever; splenomegaly; cytopenias in ≥ 2 lineages; hypertriglyceridemia and/or hypofibrinogenemia; hemophagocytosis in marrow, spleen or nodes; low/absent NK-cell activity; ferritin ≥ 500 µg/L; soluble CD25 ≥ 2,400 U/mL.',
          'Diagnosis = 5 of these 8, or a molecular diagnosis of familial HLH (PRF1, UNC13D, STX11, STXBP2; SH2D1A or XIAP in X-linked forms) [@henter-2007].',
        ], 'HLH-2004 criteria'),
        p('Langerhans cell histiocytosis, juvenile xanthogranuloma and Rosai–Dorfman disease are covered in [Bone tumors](/bone#lch).'),
      ],
      ['HLH', 'hemophagocytic', 'histiocytosis'],
    ),
    section(
      'marrow',
      'Reading a pediatric bone marrow',
      [
        ul(
          'Cellularity is high in infants (often near 100%) and declines with age.',
          '**Hematogones** — normal B-cell precursors — are numerous in young children and after chemotherapy or transplant. They show an orderly maturation continuum on flow (CD34 → CD10 → CD20), unlike the aberrant uniform immunophenotype of leukemic blasts.',
          'Metastatic small round cell tumors (neuroblastoma, rhabdomyosarcoma, Ewing) form clusters in marrow biopsies; PHOX2B, myogenin or CD99/NKX2.2 confirm lineage.',
          'Lymphoid aggregates are common and usually benign in children.',
        ),
      ],
      ['bone marrow', 'hematogones', 'cellularity', 'metastasis'],
    ),
  ],
  refs: ['alaggio-2022', 'khoury-2022'],
}

export default content
