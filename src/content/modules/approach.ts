import type { ModuleContent } from '../types'
import { flow, keyPoint, ol, p, pearl, pitfall, section, table, tool, ul } from '../dsl'

const content: ModuleContent = {
  objectives: [
    'Work any pediatric tumor through the same sequence: age → site → pattern → lineage → molecular confirmation → integrated diagnosis.',
    'Triage a fresh pediatric specimen so cytogenetic, molecular and protocol studies remain possible.',
    'Pick the ancillary test that answers the question you actually have.',
    'Write a layered report that contains every element a risk group needs.',
  ],
  mustKnow: [
    'Age and site narrow the differential more than any single stain: a renal mass at 6 weeks is a congenital mesoblastic nephroma until proven otherwise; at 3 years, Wilms; at 15 years, translocation renal cell carcinoma.',
    'Never fix the whole specimen. Keep fresh tissue for cytogenetics and flow, snap-freeze a portion, and make air-dried touch preparations for FISH.',
    'Decalcify in EDTA when molecular testing may be needed; strong acids destroy nucleic acids for FISH and sequencing.',
    'Build panels lineage-first (CD45, keratin, desmin/myogenin, PHOX2B/synaptophysin, CD99/NKX2.2, WT1, INI1), then confirm with the defining molecular test.',
    'Break-apart FISH tells you a gene is rearranged, not with what. RNA-based sequencing identifies the partner — and many pediatric tumors are defined by it.',
    'DNA methylation profiling classifies CNS tumors and many sarcomas when histology and IHC disagree [@capper-2018].',
    'Report the elements treatment protocols use: anaplasia (Wilms), INPC and MKI (neuroblastoma), fusion status (rhabdomyosarcoma), histologic subtype (hepatoblastoma), treatment response (bone sarcomas).',
    'About 8–10% of children with cancer carry a pathogenic germline variant in a predisposition gene; the pathologist often holds the first clue [@zhang-2015].',
  ],
  sections: [
    section('workflow', 'One workflow for every case', [
      flow(
        [
          '**Age** and developmental stage (corrected for prematurity)',
          '**Site** and imaging (organ, compartment, multifocality)',
          '**Pattern**: architecture and cytology',
          '**Lineage** by immunohistochemistry',
          '**Molecular** confirmation and risk biomarkers',
          '**Integrated diagnosis** with protocol elements',
        ],
        'Pediatric diagnostic sequence',
      ),
      table(
        ['Step', 'Question to ask', 'Typical trap'],
        [
          ['Age', 'Is this tumor plausible at this age? Is the tissue simply immature?', 'Calling fetal or neonatal tissue (nephrogenic zone, external granular layer, thymus) neoplastic.'],
          ['Site', 'Which entities arise here in children?', 'Forgetting metastatic neuroblastoma in bone or liver of a young child.'],
          ['Pattern', 'Round, spindle, epithelioid/rhabdoid, biphasic, triphasic, myxoid, giant-cell-rich?', 'Treating “small round blue cell” as a diagnosis rather than a starting differential.'],
          ['Lineage', 'Hematolymphoid, epithelial, myogenic, neural, mesenchymal, germ cell?', 'Single-marker reasoning (CD99 = Ewing).'],
          ['Molecular', 'Which test defines or risk-stratifies this tumor?', 'Using break-apart FISH alone when the partner matters.'],
          ['Integration', 'Does every finding fit one diagnosis?', 'Ignoring a discordant result instead of explaining it.'],
        ],
      ),
    ]),
    section(
      'age-site',
      'Age and site first',
      [
        p('Pediatric tumors are strongly age-restricted. Before the first stain, list what actually occurs at this site at this age — the interactive table below does exactly that.'),
        tool('age-site'),
        pearl('Under 5 years, a destructive bone lesion is far more often Langerhans cell histiocytosis or metastatic neuroblastoma than a primary sarcoma.'),
      ],
      ['differential', 'age', 'site'],
    ),
    section(
      'specimen',
      'Handling a pediatric tumor specimen',
      [
        p('Most pediatric solid tumors are diagnosed on limited biopsies and treated on protocols that require biology studies. Plan the tissue before it touches formalin.'),
        ol(
          'Confirm with the surgeon/radiologist what the clinical question is and whether a treatment protocol is planned.',
          'Make air-dried touch imprints (several slides) — they serve FISH (e.g. MYCN, EWSR1, FOXO1) without using up the block.',
          'Put a fresh portion in culture medium (RPMI) for karyotype and, if lymphoma or leukemia is possible, for flow cytometry.',
          'Snap-freeze a portion for RNA/DNA studies and biobanking.',
          'Fix the remainder promptly in 10% neutral buffered formalin (6–72 h); record cold ischemia time.',
          'Decalcify bone in EDTA when molecular studies may be needed.',
        ),
        table(
          ['Preparation', 'Best for', 'Comment'],
          [
            ['Fresh tissue in RPMI', 'Karyotype, flow cytometry', 'Needs viable cells; send within hours.'],
            ['Snap-frozen tissue', 'RNA sequencing, DNA studies, research protocols', 'Highest nucleic-acid quality.'],
            ['Air-dried touch preps', 'Interphase FISH', 'Fast, cheap, preserves the block.'],
            ['FFPE block', 'IHC, FISH, DNA and RNA NGS panels, methylation arrays', 'Avoid acid decalcification and over-fixation.'],
          ],
          'Modern RNA fusion panels and methylation arrays work on FFPE, so a fixed-only specimen is not lost — but karyotype and flow are.',
        ),
        pitfall('Fixing an entire core biopsy of a suspected lymphoblastic lymphoma or Ewing sarcoma loses flow cytometry and karyotype — and often the chance to enroll the patient on a biology study.'),
      ],
      ['triage', 'fresh tissue', 'touch prep', 'decalcification', 'EDTA', 'biobank'],
    ),
    section(
      'patterns',
      'Pattern → first differential',
      [
        table(
          ['Pattern', 'Pediatric entities to consider first'],
          [
            ['Small round blue cells', 'Neuroblastoma, Wilms (blastemal), Ewing and other round cell sarcomas, rhabdomyosarcoma, lymphoblastic/Burkitt lymphoma, DSRCT, rhabdoid tumor, medulloblastoma/retinoblastoma (by site) — see [SRBCT](/srbct)'],
            ['Spindle cells (infant)', 'Infantile fibrosarcoma/kinase-fusion tumors, myofibroma, fibromatoses, congenital mesoblastic nephroma, spindle cell rhabdomyosarcoma'],
            ['Spindle cells (adolescent)', 'Synovial sarcoma, MPNST, desmoid, nodular fasciitis, DFSP, IMT'],
            ['Epithelioid / rhabdoid', 'Malignant rhabdoid tumor, epithelioid sarcoma, renal medullary carcinoma, ALCL, melanoma, alveolar soft part sarcoma'],
            ['Biphasic / triphasic', 'Wilms tumor, synovial sarcoma, mixed hepatoblastoma, teratoma, pleuropulmonary blastoma, myofibroma'],
            ['Clear cells', 'Ewing (glycogen), clear cell sarcoma of kidney, yolk sac tumor, translocation RCC, germinoma'],
            ['Myxoid', 'Embryonal RMS, lipoblastoma, undifferentiated embryonal sarcoma of liver, myxoid liposarcoma, BCOR-altered sarcoma'],
            ['Giant-cell-rich', 'Aneurysmal bone cyst, chondroblastoma, giant cell–rich osteosarcoma, non-ossifying fibroma, JXG, LCH'],
          ],
        ),
      ],
      ['morphology', 'pattern'],
    ),
    section(
      'ancillary',
      'Choosing the ancillary test',
      [
        table(
          ['Method', 'Answers', 'Limitation'],
          [
            ['Immunohistochemistry', 'Lineage; surrogates for genetic events (INI1, BCOR, pan-TRK, H3 K27M, nuclear β-catenin, BRAF V600E)', 'Antibody clone and pattern matter (e.g. WT1 N- vs C-terminus).'],
            ['FISH, break-apart', 'Is gene X rearranged? (EWSR1, FOXO1, ALK, NTRK3, ETV6)', 'Partner unknown; misses small inversions and cryptic fusions.'],
            ['FISH, amplification', 'MYCN amplification in neuroblastoma; MDM2 in low-grade osteosarcoma', 'Needs adequate tumor nuclei; heterogeneity.'],
            ['RNA-based NGS / RT-PCR', 'Exact fusion and partner, including novel partners', 'RNA quality; RT-PCR only finds what it targets.'],
            ['DNA NGS', 'Mutations (ALK, BRAF, TP53, DICER1, H3), copy number, tumor mutational burden', 'Variants of uncertain significance; germline implications.'],
            ['Chromosomal microarray', 'Copy number and LOH: neuroblastoma SCAs, Wilms 1q gain and 1p/16q LOH', 'Balanced rearrangements invisible.'],
            ['DNA methylation array', 'Tumor class (CNS, sarcoma) plus a copy-number profile', 'Purity-dependent; classifier versions change.'],
            ['Karyotype', 'Genome-wide view of balanced and unbalanced changes', 'Requires fresh, dividing cells.'],
          ],
        ),
        pitfall('EWSR1 is rearranged in Ewing sarcoma, DSRCT, clear cell sarcoma, angiomatoid fibrous histiocytoma, myoepithelial tumors, NFATC2- and PATZ1-rearranged sarcomas and more. A positive EWSR1 break-apart probe is not a diagnosis of Ewing sarcoma [@hung-2016].'),
      ],
      ['FISH', 'NGS', 'methylation', 'karyotype', 'microarray'],
    ),
    section(
      'integrated',
      'The integrated report',
      [
        p('Treatment groups depend on specific pathologic findings. A report that omits them forces repeat review or misassigns risk. Use the CAP pediatric protocols as the minimum dataset [@cap].'),
        table(
          ['Tumor', 'Elements the risk group needs'],
          [
            ['Wilms tumor', 'Favorable histology vs focal/diffuse anaplasia; stage elements (capsule, renal sinus vessels, margins, nodes, rupture/spill); nephrogenic rests; 1q gain and LOH 1p/16q'],
            ['Neuroblastoma', 'INPC category, grade, MKI and favorable/unfavorable histology; MYCN, ploidy, segmental aberrations (1p, 11q, 17q…)'],
            ['Rhabdomyosarcoma', 'Subtype; PAX3/PAX7::FOXO1 fusion status; margins; nodes'],
            ['Hepatoblastoma', 'Histologic components incl. well-differentiated fetal and small cell undifferentiated (with INI1 result); margins; vascular invasion; % viable tumor after chemotherapy'],
            ['Ewing / osteosarcoma', 'Fusion; margins; percentage of treatment-induced necrosis on the mapped resection'],
            ['Germ cell tumor', 'Every component with its proportion; prepubertal vs postpubertal type; lymphovascular invasion'],
          ],
        ),
        keyPoint('For CNS tumors, follow the WHO CNS5 layered format: integrated diagnosis → histologic diagnosis → CNS WHO grade → molecular information [@louis-2021].'),
      ],
      ['synoptic', 'report', 'risk group', 'CAP'],
    ),
    section(
      'germline',
      'When to raise a germline predisposition',
      [
        p('Many predisposition syndromes announce themselves through a tumor type, an immunophenotype or a pattern before any family history is known.'),
        ul(
          '**Tumor types**: adrenocortical carcinoma, choroid plexus carcinoma, pleuropulmonary blastoma, any rhabdoid tumor, retinoblastoma, pheochromocytoma/paraganglioma, hypodiploid ALL, SHH-medulloblastoma with TP53 mutation, anaplastic rhabdomyosarcoma in a young child.',
          '**Patterns**: bilateral or multifocal tumors, nephrogenic rests, more than one primary tumor.',
          '**Immunohistochemistry**: loss of a mismatch-repair protein in tumor *and* normal cells (constitutional MMR deficiency); SMARCB1 loss in an infant.',
          '**Phenotype**: overgrowth, café-au-lait macules, macrocephaly, dysmorphic features.',
        ),
        p('See [Cancer predisposition syndromes](/syndromes) for the full map.'),
      ],
      ['germline', 'predisposition', 'genetic counseling'],
    ),
    section('immature', 'Immature is not malignant', [
      p('High cellularity, high N:C ratio and mitoses are normal in developing tissue. Always compare with the expected maturity for gestational or postnatal age.'),
      ul(
        'Nephrogenic zone in the subcapsular cortex until ~34–36 weeks of gestation.',
        'External granular layer of the cerebellum until ~1 year of age.',
        'Densely packed TdT-positive cortical thymocytes in the normal thymus.',
        'Hepatic extramedullary hematopoiesis at birth and in the first weeks of life.',
        'OCT4-positive gonocytes in the infant testis during the first year.',
      ),
      p('Details and mimics: [Developmental histology](/development) and [Pitfalls](/pitfalls).'),
    ]),
  ],
  refs: ['who-peds'],
}

export default content
