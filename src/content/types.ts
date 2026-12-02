import type { LucideIcon } from 'lucide-react'

export type TrackId = 'foundations' | 'perinatal' | 'tumors' | 'systems'

export type FigureId =
  | 'rosettes'
  | 'wilms-triphasic'
  | 'rms-patterns'
  | 'schiller-duval'
  | 'nephrogenic-rests'
  | 'hepatoblastoma-patterns'
  | 'hyaline-membranes'
  | 'placenta-map'
  | 'nb-spectrum'
  | 'growth-plate'

export type ToolId =
  | 'srbct-solver'
  | 'inpc-classifier'
  | 'age-site'
  | 'lung-development'
  | 'chorio-stager'
  | 'maceration-timer'
  | 'hirschsprung-sim'

export type Tone = 'pearl' | 'pitfall' | 'key' | 'update' | 'danger'

export interface Entity {
  name: string
  aka?: string
  tags?: string[]
  summary?: string
  rows: [label: string, value: string][]
}

export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'list'; items: string[]; ordered?: boolean }
  | { kind: 'table'; head: string[]; rows: string[][]; caption?: string }
  | { kind: 'callout'; tone: Tone; title?: string; body: string | string[] }
  | {
      kind: 'compare'
      columns: { title: string; tone?: 'good' | 'bad' | 'neutral' | 'primary' | 'accent'; points: string[] }[]
    }
  | { kind: 'flow'; steps: string[]; title?: string }
  | { kind: 'entity'; entity: Entity }
  | { kind: 'figure'; id: FigureId; caption?: string }
  | { kind: 'tool'; id: ToolId }
  | { kind: 'defs'; items: [term: string, definition: string][] }

export interface Section {
  id: string
  title: string
  blocks: Block[]
  keywords?: string[]
}

export interface ModuleContent {
  objectives: string[]
  mustKnow: string[]
  sections: Section[]
  /** Additional references beyond inline [@key] citations. */
  refs?: string[]
}

export interface ModuleMeta {
  id: string
  title: string
  short: string
  blurb: string
  track: TrackId
  icon: LucideIcon
  /** Tailwind gradient classes for the module badge. */
  hue: string
  minutes: number
}

export interface Reference {
  key: string
  /** Full citation text. */
  cite: string
  /** Short label, e.g. "Khong 2016". */
  short: string
  /** Optional verified URL; otherwise a PubMed title search is generated. */
  url?: string
  /** Books/consensus pages without PubMed indexing. */
  noPubmed?: boolean
}

export interface Question {
  id: string
  module: string
  stem: string
  options: string[]
  /** Index into options of the correct answer. */
  answer: number
  explanation: string
  refs?: string[]
  level?: 1 | 2 | 3
}

export interface CaseStep {
  label: string
  items: string[]
}

export interface CaseStudy {
  id: string
  title: string
  module: string
  level: 1 | 2 | 3
  presentation: string
  steps: CaseStep[]
  question: string
  options: string[]
  answer: number
  diagnosis: string
  teaching: string[]
  pitfall?: string
  refs?: string[]
}

export interface Flashcard {
  id: string
  module: string
  front: string
  back: string
}

export interface GlossaryTerm {
  term: string
  def: string
  module?: string
}
