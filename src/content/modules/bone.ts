import type { ModuleContent } from '../types'
import { entity, keyPoint, pearl, pitfall, section, table, ul, update } from '../dsl'

const content: ModuleContent = {
  objectives: [
    'Use age, bone, location within the bone and imaging pattern to rank a pediatric bone lesion differential.',
    'Diagnose and subtype osteosarcoma and grade its response to chemotherapy.',
    'Recognize LCH and the common benign lesions, with their defining genetic events.',
    'Avoid the classic bone mimics: callus, telangiectatic osteosarcoma vs ABC, small cell osteosarcoma vs Ewing.',
  ],
  mustKnow: [
    'Never sign out a bone lesion without the imaging: location (epiphysis, metaphysis, diaphysis), margins and matrix often decide the diagnosis.',
    'Osteosarcoma is the most common primary malignant bone tumor of children and adolescents; Ewing sarcoma is second.',
    'Osteosarcoma requires malignant cells producing osteoid; subtypes include osteoblastic, chondroblastic, fibroblastic, telangiectatic and small cell.',
    'Response to preoperative chemotherapy is graded on a mapped resection: ≥ 90% necrosis is a good response and predicts survival [@rosen-1982; @bielack-2002].',
    'LCH: CD1a+ and langerin (CD207)+ cells with grooved nuclei; BRAF V600E in about half, MAP2K1 in many of the rest [@allen-2018].',
    'Chondroblastoma (epiphysis) carries H3-3B K36M (new notation p.K37M) and stains with H3K36M antibody [@behjati-2013].',
    'Primary aneurysmal bone cyst is USP6-rearranged; non-ossifying fibroma harbors MAPK-pathway (KRAS, FGFR1) mutations; osteoblastoma/osteoid osteoma carry FOS/FOSB rearrangements [@baumhoer-2019; @fittall-2018].',
    'Decalcify in EDTA when molecular testing (fusion, MDM2, H3) may be needed.',
  ],
  sections: [
    section(
      'approach',
      'Location, location, location',
      [
        table(
          ['Location', 'Common pediatric lesions'],
          [
            ['Epiphysis / apophysis', 'Chondroblastoma, infection (Brodie abscess), Langerhans cell histiocytosis (rarely)'],
            ['Metaphysis', 'Osteosarcoma, non-ossifying fibroma, osteochondroma, aneurysmal bone cyst, simple bone cyst, osteomyelitis'],
            ['Diaphysis', 'Ewing sarcoma, LCH, fibrous dysplasia, osteoid osteoma (cortex), leukemia/lymphoma'],
            ['Anterior tibial cortex', 'Osteofibrous dysplasia, adamantinoma'],
            ['Flat bones / skull', 'LCH, Ewing sarcoma, metastatic neuroblastoma'],
            ['Spine (posterior elements)', 'Osteoblastoma, ABC, osteoid osteoma'],
            ['Vertebral body collapse (vertebra plana)', 'LCH'],
          ],
        ),
        pearl('In a child under 5, a lytic destructive lesion is far more likely to be LCH, infection or metastatic neuroblastoma than a primary sarcoma.'),
      ],
      ['bone lesion', 'radiology', 'epiphysis', 'metaphysis', 'diaphysis'],
    ),
    section(
      'osteosarcoma',
      'Osteosarcoma',
      [
        entity({
          name: 'Conventional (high-grade) osteosarcoma',
          tags: ['Adolescents (growth spurt)', 'Metaphysis around the knee', 'Malignant osteoid'],
          rows: [
            ['Sites', 'Distal femur, proximal tibia, proximal humerus.'],
            ['Histology', 'Pleomorphic malignant cells producing lace-like or sheet-like osteoid; permeative growth trapping host trabeculae.'],
            ['Subtypes', 'Osteoblastic (most common), chondroblastic, fibroblastic; telangiectatic (blood-filled spaces with malignant septa); small cell (round cells + osteoid); giant cell–rich.'],
            ['IHC', 'SATB2 supports osteoblastic differentiation (not specific).'],
            ['Genetics', 'Complex karyotype; TP53 and RB1 inactivation. Syndromes: Li–Fraumeni (TP53), hereditary retinoblastoma (RB1), Rothmund–Thomson (RECQL4), Bloom, Werner, Diamond–Blackfan.'],
          ],
        }),
        table(
          ['Huvos grade', 'Treatment effect', 'Meaning'],
          [
            ['I', 'Little or no necrosis', 'Poor response'],
            ['II', '50–89% necrosis', 'Poor response'],
            ['III', '90–99% necrosis (scattered viable tumor)', 'Good response'],
            ['IV', 'No viable tumor (100%)', 'Good response'],
          ],
          'Map the largest longitudinal slab of the resection and estimate the viable fraction across all blocks [@rosen-1982; @bielack-2002].',
        ),
        table(
          ['Surface / low-grade subtypes', 'Key features'],
          [
            ['Parosteal osteosarcoma', 'Posterior distal femur surface; well-differentiated bony trabeculae in bland spindle stroma; MDM2/CDK4 amplification'],
            ['Periosteal osteosarcoma', 'Diaphyseal surface; predominantly chondroblastic, intermediate grade'],
            ['Low-grade central osteosarcoma', 'Medullary; fibrous dysplasia–like; MDM2 amplification'],
          ],
        ),
        update('WHO 2026 makes no change to osteosarcoma classification; it notes that H3.3 G34W-mutant “osteosarcomas” may be malignant giant cell tumors of bone [@hornick-2026].'),
      ],
      ['osteosarcoma', 'Huvos', 'necrosis', 'telangiectatic', 'small cell osteosarcoma', 'parosteal', 'SATB2'],
    ),
    section(
      'ewing-bone',
      'Ewing sarcoma of bone',
      [
        ul(
          'Second most common primary malignant bone tumor in children; diaphysis or metadiaphysis of long bones, pelvis and ribs; permeative “moth-eaten” destruction with lamellated (“onion-skin”) periosteal reaction and a large soft tissue mass.',
          'Diagnosis and the round cell sarcoma differential: see [Small round blue cell tumors](/srbct#ewing).',
          'Report percentage of necrosis after chemotherapy and margins on the resection.',
        ),
      ],
      ['Ewing sarcoma', 'onion skin'],
    ),
    section(
      'lch',
      'Langerhans cell histiocytosis and other histiocytoses',
      [
        entity({
          name: 'Langerhans cell histiocytosis (LCH)',
          tags: ['Peak 1–4 years', 'Skull, femur, spine, ribs', 'Myeloid neoplasm'],
          rows: [
            ['Histology', 'Langerhans cells with grooved, folded (“coffee-bean”) nuclei and eosinophilic cytoplasm, with eosinophils (sometimes abscesses), giant cells and necrosis.'],
            ['IHC', 'CD1a+, langerin (CD207)+, S100+; BRAF V600E (VE1) in ~50%.'],
            ['Genetics', 'MAPK pathway: BRAF V600E, MAP2K1, other BRAF alterations; now classified as a myeloid neoplasm [@khoury-2022; @emile-2016].'],
            ['Clinical spectrum', 'Single-system (bone, skin) to multisystem; involvement of liver, spleen or marrow (“risk organs”) worsens prognosis.'],
          ],
        }),
        table(
          ['Mimic', 'Distinguishing features'],
          [
            ['Juvenile xanthogranuloma', 'CD163+, CD68+, factor XIIIa+; CD1a−, langerin−; Touton giant cells'],
            ['Rosai–Dorfman disease', 'Large S100+ histiocytes with emperipolesis; CD1a−; KRAS/MAP2K1 mutations in some'],
            ['Reactive Langerhans cells', 'Scattered (not sheets) in dermatopathic lymphadenitis or chronic inflammation'],
            ['Osteomyelitis with eosinophils', 'Neutrophils, granulation tissue, few CD1a+ cells'],
          ],
        ),
      ],
      ['LCH', 'Langerhans cell histiocytosis', 'CD1a', 'langerin', 'BRAF V600E', 'JXG', 'Rosai-Dorfman'],
    ),
    section(
      'benign',
      'Benign and intermediate lesions',
      [
        table(
          ['Lesion', 'Where / who', 'Histology', 'Genetics / marker'],
          [
            ['Osteochondroma', 'Metaphysis, grows away from joint; most common benign bone tumor', 'Cartilage cap over cancellous bone continuous with the medulla', 'EXT1/EXT2 (multiple hereditary exostoses)'],
            ['Enchondroma', 'Hands; multiple in Ollier/Maffucci', 'Lobules of hyaline cartilage', 'IDH1/IDH2'],
            ['Chondroblastoma', 'Epiphysis of skeletally immature patients', 'Polygonal chondroblasts with grooved nuclei, chondroid matrix, “chicken-wire” calcification, giant cells', 'H3-3B p.K37M (K36M); H3K36M IHC; a very small subset is malignant [@behjati-2013; @hornick-2026]'],
            ['Chondromyxoid fibroma', 'Metaphysis of long bones', 'Lobules with stellate cells in chondromyxoid matrix, hypercellular periphery', 'GRM1 rearrangement'],
            ['Osteoid osteoma / osteoblastoma', 'Cortex of long bones (OO, < 2 cm nidus, night pain relieved by NSAIDs); spine posterior elements (OB, ≥ 2 cm)', 'Interlacing woven bone rimmed by osteoblasts in vascular stroma', 'FOS/FOSB rearrangement [@fittall-2018]'],
            ['Aneurysmal bone cyst', 'Metaphysis, spine; fluid–fluid levels', 'Blood-filled spaces with fibrous septa, giant cells, “blue bone”', 'USP6 rearrangement in primary ABC'],
            ['Simple (unicameral) bone cyst', 'Proximal humerus/femur', 'Thin fibrous lining, cementum-like material', '“Fallen fragment” sign on imaging'],
            ['Non-ossifying fibroma', 'Eccentric metaphyseal cortex', 'Storiform fibroblasts, giant cells, foamy macrophages, hemosiderin', 'KRAS / FGFR1 (MAPK) mutations [@baumhoer-2019]'],
            ['Fibrous dysplasia', 'Any bone; polyostotic in McCune–Albright', '“Chinese character” woven bone without osteoblastic rimming', 'GNAS activating mutations'],
            ['Osteofibrous dysplasia', 'Anterior tibial cortex', 'Woven bone with osteoblastic rimming; scattered keratin+ cells', 'Related to adamantinoma'],
            ['Giant cell tumor of bone', 'Epiphysis after skeletal maturity (rare in children)', 'Sheets of evenly distributed giant cells in mononuclear stroma', 'H3-3A p.G35W (G34W); G34W IHC'],
          ],
        ),
      ],
      ['osteochondroma', 'chondroblastoma', 'osteoid osteoma', 'osteoblastoma', 'aneurysmal bone cyst', 'non-ossifying fibroma', 'fibrous dysplasia', 'USP6', 'H3K36M'],
    ),
    section(
      'other',
      'Other malignant bone tumors',
      [
        table(
          ['Tumor', 'Clues', 'Test'],
          [
            ['Mesenchymal chondrosarcoma', 'Round cells with islands of hyaline cartilage and staghorn vessels; jaw, ribs, spine', 'HEY1::NCOA2; NKX2.2 and CD99 often positive (Ewing mimic)'],
            ['TFCP2-rearranged rhabdomyosarcoma', 'Craniofacial bones of young adults; spindle/epithelioid', 'EWSR1/FUS::TFCP2; desmin, myogenin, keratin, ALK [@hornick-2026]'],
            ['B-lymphoblastic lymphoma of bone', 'Lytic lesion in a child', 'TdT, CD79a, PAX5'],
            ['Metastatic neuroblastoma', 'Young child, multiple skull/long-bone lesions', 'PHOX2B'],
            ['Adamantinoma', 'Tibia, young adults', 'Keratin+ epithelial nests in osteofibrous stroma'],
          ],
        ),
      ],
      ['mesenchymal chondrosarcoma', 'HEY1', 'adamantinoma', 'TFCP2'],
    ),
    section(
      'pitfalls',
      'Bone pitfalls',
      [
        ul(
          '**Fracture callus** shows exuberant woven bone and cartilage with mitoses — zonation and maturation, not atypia, are the clue. Check for a fracture on imaging.',
          '**Telangiectatic osteosarcoma vs ABC**: look for atypical, mitotically active cells in the septa and malignant osteoid; ABC has bland septa (and USP6 rearrangement).',
          '**Small cell osteosarcoma vs Ewing**: both CD99+; find osteoid; Ewing has a FET::ETS fusion.',
          '**Chondroblastic osteosarcoma vs chondrosarcoma**: chondrosarcoma is rare in children; osteoid production decides.',
          '**Secondary ABC** change occurs within chondroblastoma, giant cell tumor, osteoblastoma and osteosarcoma — sample the solid areas.',
        ),
        pitfall('Strong acid decalcification destroys DNA/RNA and hampers FISH and NGS. Use EDTA for biopsies where fusion, MDM2 or histone testing may be needed.'),
        keyPoint('A bone biopsy diagnosis is a three-way agreement between clinician, radiologist and pathologist. If the histology does not fit the imaging, say so before treatment starts.'),
      ],
      ['callus', 'pitfall', 'decalcification'],
    ),
  ],
  refs: ['who-stb5', 'who-peds', 'cap'],
}

export default content
