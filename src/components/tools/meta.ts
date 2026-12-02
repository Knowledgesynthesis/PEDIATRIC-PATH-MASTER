import { Atom, FlaskConical, Hourglass, MapPin, Scan, Thermometer, Wind } from 'lucide-react'
import type { ToolId } from '../../content/types'

export const toolList: { id: ToolId; title: string; description: string; module: string; keywords: string; icon: typeof Atom }[] = [
  {
    id: 'srbct-solver',
    title: 'SRBCT IHC solver',
    description: 'Enter stain results, age and site to get a ranked small round cell tumor differential, the evidence for and against each, and the most informative next stain.',
    module: 'srbct',
    keywords: 'small round blue cell immunohistochemistry panel ewing rhabdomyosarcoma neuroblastoma lymphoma cd99 nkx2.2 wt1 desmin',
    icon: FlaskConical,
  },
  {
    id: 'inpc-classifier',
    title: 'INPC neuroblastoma classifier',
    description: 'Category, age, grade and MKI → favorable or unfavorable histology, with the rule that decided it.',
    module: 'neuroblastoma',
    keywords: 'shimada mitosis karyorrhexis index ganglioneuroblastoma favorable unfavorable histology',
    icon: Atom,
  },
  {
    id: 'age-site',
    title: 'Age × site differential',
    description: 'Pick a site and an age band to see the short list that actually occurs, with one discriminating clue each.',
    module: 'approach',
    keywords: 'differential diagnosis mass kidney liver bone soft tissue mediastinum brain testis ovary',
    icon: MapPin,
  },
  {
    id: 'lung-development',
    title: 'Lung development explorer',
    description: 'Scrub through gestation to see each stage of lung development, its histology and the disorders that begin there.',
    module: 'development',
    keywords: 'pseudoglandular canalicular saccular alveolar viability surfactant hypoplasia',
    icon: Wind,
  },
  {
    id: 'chorio-stager',
    title: 'Chorioamnionitis stager',
    description: 'Stage and grade the maternal and fetal inflammatory responses (Amsterdam) and get the report line.',
    module: 'perinatal',
    keywords: 'acute chorioamnionitis funisitis umbilical arteritis placenta inflammation staging grading',
    icon: Thermometer,
  },
  {
    id: 'maceration-timer',
    title: 'Stillbirth time-since-death estimator',
    description: 'External and placental findings → minimum interval between intrauterine death and delivery (Genest criteria).',
    module: 'autopsy',
    keywords: 'maceration desquamation stillbirth timing intrauterine fetal death placenta villous fibrosis',
    icon: Hourglass,
  },
  {
    id: 'hirschsprung-sim',
    title: 'Hirschsprung biopsy simulator',
    description: 'Choose disease extent, biopsy level and type; see the findings, calretinin pattern and whether the biopsy is adequate.',
    module: 'neonatal',
    keywords: 'aganglionosis suction rectal biopsy calretinin ganglion cells transition zone dentate line',
    icon: Scan,
  },
]
