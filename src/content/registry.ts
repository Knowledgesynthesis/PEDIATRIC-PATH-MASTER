import {
  Atom,
  Bean,
  Bone,
  Brain,
  CircleDot,
  ClipboardList,
  Compass,
  Dna,
  Droplet,
  Droplets,
  Egg,
  HeartPulse,
  Activity,
  Baby,
  Layers,
  Sprout,
  TestTubes,
  TriangleAlert,
} from 'lucide-react'
import type { ModuleContent, ModuleMeta, TrackId } from './types'

export const tracks: { id: TrackId; title: string; blurb: string }[] = [
  { id: 'foundations', title: 'Foundations', blurb: 'How pediatric pathologists think, and what normal looks like at every age.' },
  { id: 'perinatal', title: 'Perinatal & Neonatal', blurb: 'Placenta, stillbirth, malformations, the newborn and the perinatal autopsy.' },
  { id: 'tumors', title: 'Pediatric Tumors', blurb: 'Small round cell tumors through liver, CNS, bone, germ cell and blood.' },
  { id: 'systems', title: 'Systems, Genetics & Integration', blurb: 'Organ pathology, predisposition syndromes, ancillary testing and pitfalls.' },
]

export const modules: ModuleMeta[] = [
  { id: 'approach', title: 'The Pediatric Diagnostic Approach', short: 'Diagnostic approach', blurb: 'Age, site, pattern, ancillary tests — and how to handle a pediatric tumor specimen.', track: 'foundations', icon: Compass, hue: 'from-sky-500 to-indigo-500', minutes: 15 },
  { id: 'development', title: 'Developmental Histology', short: 'Development', blurb: 'Normal lung, kidney, liver, adrenal, lymphoid, bone and brain maturation — and their mimics.', track: 'foundations', icon: Sprout, hue: 'from-emerald-500 to-teal-500', minutes: 25 },
  { id: 'perinatal', title: 'Placenta, Stillbirth & Malformations', short: 'Perinatal', blurb: 'Amsterdam placental patterns, stillbirth work-up, timing of death and dysmorphology.', track: 'perinatal', icon: HeartPulse, hue: 'from-rose-500 to-pink-500', minutes: 35 },
  { id: 'neonatal', title: 'Neonatal Pathology', short: 'Neonatal', blurb: 'RDS/BPD, lung malformations, brain injury, NEC, Hirschsprung, infant cholestasis and the kidney.', track: 'perinatal', icon: Baby, hue: 'from-fuchsia-500 to-purple-500', minutes: 40 },
  { id: 'autopsy', title: 'Perinatal & Pediatric Autopsy', short: 'Autopsy', blurb: 'Technique, measurements, sampling for genetics/metabolic studies and sudden unexpected infant death.', track: 'perinatal', icon: ClipboardList, hue: 'from-teal-500 to-cyan-600', minutes: 25 },
  { id: 'srbct', title: 'Small Round Blue Cell Tumors', short: 'SRBCT', blurb: 'The differential, the panel logic, rosettes, Ewing and the new round cell sarcomas.', track: 'tumors', icon: CircleDot, hue: 'from-indigo-500 to-violet-600', minutes: 35 },
  { id: 'neuroblastoma', title: 'Neuroblastic Tumors', short: 'Neuroblastoma', blurb: 'INPC histology, MKI, genomics, INRG staging and COG risk.', track: 'tumors', icon: Atom, hue: 'from-violet-500 to-purple-600', minutes: 30 },
  { id: 'renal-tumors', title: 'Pediatric Renal Tumors', short: 'Kidney tumors', blurb: 'Wilms tumor, nephrogenic rests, anaplasia, staging and the non-Wilms tumors.', track: 'tumors', icon: Bean, hue: 'from-amber-500 to-orange-600', minutes: 35 },
  { id: 'soft-tissue', title: 'Soft Tissue Tumors', short: 'Soft tissue', blurb: 'Rhabdomyosarcoma (WHO 2026), infantile fibroblastic tumors, NTRK and vascular tumors.', track: 'tumors', icon: Layers, hue: 'from-orange-500 to-red-500', minutes: 35 },
  { id: 'bone', title: 'Bone Tumors', short: 'Bone', blurb: 'Osteosarcoma, Ewing, LCH and the benign lesions that dominate childhood.', track: 'tumors', icon: Bone, hue: 'from-stone-500 to-zinc-600', minutes: 25 },
  { id: 'cns', title: 'CNS Tumors', short: 'CNS', blurb: 'WHO CNS5 pediatric families: gliomas, medulloblastoma, ependymoma, embryonal tumors.', track: 'tumors', icon: Brain, hue: 'from-pink-500 to-rose-600', minutes: 35 },
  { id: 'germ-cell', title: 'Germ Cell & Gonadal Tumors', short: 'Germ cell', blurb: 'Prepubertal vs postpubertal types, sacrococcygeal teratoma, ovary, testis, DSD.', track: 'tumors', icon: Egg, hue: 'from-yellow-500 to-amber-600', minutes: 25 },
  { id: 'liver-tumors', title: 'Liver Tumors', short: 'Liver', blurb: 'Hepatoblastoma consensus classification, CHIC risk, HCC, UES and vascular tumors.', track: 'tumors', icon: Droplets, hue: 'from-lime-500 to-green-600', minutes: 25 },
  { id: 'heme', title: 'Pediatric Hematopathology', short: 'Hematopathology', blurb: 'ALL/LBL, Burkitt, Hodgkin, ALCL, Down syndrome myeloid disease, LCH and HLH.', track: 'tumors', icon: Droplet, hue: 'from-red-500 to-rose-600', minutes: 25 },
  { id: 'gi-endocrine', title: 'GI, Liver & Endocrine', short: 'GI & endocrine', blurb: 'Polyps and polyposis, pediatric IBD, EoE, celiac, thyroid and adrenal cortex.', track: 'systems', icon: Activity, hue: 'from-cyan-500 to-sky-600', minutes: 25 },
  { id: 'syndromes', title: 'Cancer Predisposition Syndromes', short: 'Predisposition', blurb: 'When a pathologist should raise a germline syndrome — and which one.', track: 'systems', icon: Dna, hue: 'from-blue-500 to-indigo-600', minutes: 20 },
  { id: 'ihc-molecular', title: 'IHC & Molecular Toolkit', short: 'IHC & molecular', blurb: 'Marker logic, surrogate stains, fusion biology and choosing the right test.', track: 'systems', icon: TestTubes, hue: 'from-sky-500 to-cyan-600', minutes: 25 },
  { id: 'pitfalls', title: 'Pitfalls & Mimics', short: 'Pitfalls', blurb: 'The mistakes that recur in pediatric sign-out, and how to avoid each one.', track: 'systems', icon: TriangleAlert, hue: 'from-amber-500 to-yellow-600', minutes: 20 },
]

export const moduleById: Record<string, ModuleMeta> = Object.fromEntries(modules.map((m) => [m.id, m]))

type Loader = () => Promise<{ default: ModuleContent }>

export const moduleLoaders: Record<string, Loader> = {
  approach: () => import('./modules/approach'),
  development: () => import('./modules/development'),
  perinatal: () => import('./modules/perinatal'),
  neonatal: () => import('./modules/neonatal'),
  autopsy: () => import('./modules/autopsy'),
  srbct: () => import('./modules/srbct'),
  neuroblastoma: () => import('./modules/neuroblastoma'),
  'renal-tumors': () => import('./modules/renal-tumors'),
  'soft-tissue': () => import('./modules/soft-tissue'),
  bone: () => import('./modules/bone'),
  cns: () => import('./modules/cns'),
  'germ-cell': () => import('./modules/germ-cell'),
  'liver-tumors': () => import('./modules/liver-tumors'),
  heme: () => import('./modules/heme'),
  'gi-endocrine': () => import('./modules/gi-endocrine'),
  syndromes: () => import('./modules/syndromes'),
  'ihc-molecular': () => import('./modules/ihc-molecular'),
  pitfalls: () => import('./modules/pitfalls'),
}

const cache = new Map<string, ModuleContent>()

export async function loadModule(id: string): Promise<ModuleContent> {
  const hit = cache.get(id)
  if (hit) return hit
  const loader = moduleLoaders[id]
  if (!loader) throw new Error(`Unknown module: ${id}`)
  const content = (await loader()).default
  cache.set(id, content)
  return content
}

export function getCachedModule(id: string): ModuleContent | undefined {
  return cache.get(id)
}

export function adjacentModules(id: string): { prev?: ModuleMeta; next?: ModuleMeta } {
  const index = modules.findIndex((m) => m.id === id)
  return { prev: modules[index - 1], next: modules[index + 1] }
}

/** Old routes from v1 of the app that should keep working. */
export const legacyRedirects: Record<string, string> = {
  '/ped-tumors': '/cns',
  '/peds-gi-gu': '/gi-endocrine',
  '/assessment': '/quiz',
}
