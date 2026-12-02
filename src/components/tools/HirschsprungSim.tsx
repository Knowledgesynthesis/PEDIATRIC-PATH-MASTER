import { useState } from 'react'
import { Scan } from 'lucide-react'
import { cn } from '../../lib/utils'
import { Segmented } from '../ui/primitives'
import { ToolFrame } from './ToolFrame'

type Scenario = 'normal' | 'short' | 'long' | 'tca'
type BiopsyType = 'suction' | 'full'

/** Aganglionic length above the dentate line (cm) and transition zone length. */
const scenarios: Record<Scenario, { label: string; agang: number; tz: number; note: string }> = {
  normal: { label: 'No Hirschsprung', agang: 0, tz: 0, note: 'Constipation of another cause.' },
  short: { label: 'Rectosigmoid (classic)', agang: 15, tz: 5, note: 'About three quarters of cases; boys outnumber girls ~4:1.' },
  long: { label: 'Long segment', agang: 40, tz: 6, note: 'Extends proximal to the sigmoid colon.' },
  tca: { label: 'Total colonic', agang: 100, tz: 8, note: 'Entire colon ± small bowel; hypertrophic nerves often absent.' },
}

const MAX = 60

export default function HirschsprungSim() {
  const [scenario, setScenario] = useState<Scenario>('short')
  const [cm, setCm] = useState(3)
  const [type, setType] = useState<BiopsyType>('suction')
  const [adequate, setAdequate] = useState(true)
  const s = scenarios[scenario]

  const tooLow = cm < 2
  const aganglionic = cm < s.agang
  const inTz = !aganglionic && cm < s.agang + s.tz && s.agang > 0

  let verdict: { tone: 'ok' | 'bad' | 'warn'; title: string; lines: string[] }
  if (type === 'suction' && !adequate) {
    verdict = {
      tone: 'warn',
      title: 'Inadequate — cannot exclude Hirschsprung',
      lines: ['Too little submucosa to assess the submucosal plexus (aim for submucosa at least as thick as the mucosa).', 'Request repeat suction biopsies or a full-thickness biopsy.'],
    }
  } else if (tooLow) {
    verdict = {
      tone: 'warn',
      title: cm < 1 ? 'Non-diagnostic level' : 'Borderline level',
      lines: [
        'The distal anal canal and the first ~1–2 cm above the dentate line are physiologically hypoganglionic.',
        'ERNICA advises suction biopsies at least 2 cm above the dentate line (3 cm from the anal verge).',
        aganglionic ? 'Absent ganglion cells here are uninterpretable.' : 'Ganglion cells, if seen, still exclude HSCR.',
      ],
    }
  } else if (aganglionic) {
    verdict = {
      tone: 'bad',
      title: 'Aganglionosis — diagnostic of Hirschsprung disease',
      lines: [
        `No ganglion cells in the submucosal${type === 'full' ? ' and myenteric' : ''} plexus after examining many levels.`,
        'Calretinin: no positive nerve fibrils in the lamina propria/muscularis mucosae.',
        scenario === 'tca' ? 'Hypertrophic nerves may be absent in total colonic aganglionosis — do not let that reassure you.' : 'Hypertrophic submucosal nerve trunks (> 40 µm) usually present.',
      ],
    }
  } else if (inTz) {
    verdict = {
      tone: 'warn',
      title: 'Transition zone',
      lines: [
        'Ganglion cells present but reduced or patchy, often with hypertrophic nerves; myenteric plexus may be incomplete around the circumference.',
        'Not an acceptable proximal resection margin — pulling through transition-zone bowel causes persistent obstructive symptoms.',
      ],
    }
  } else {
    verdict = {
      tone: 'ok',
      title: 'Ganglion cells present — Hirschsprung excluded at this level',
      lines: [
        'Submucosal ganglion cells identified; calretinin-positive mucosal nerve fibrils present.',
        s.agang > 0 ? 'This is normally innervated bowel proximal to the transition zone (a suitable pull-through level).' : 'Aganglionosis essentially always involves the distal rectum (skip lesions are exceptional), so ganglion cells in an adequate distal biopsy exclude it.',
      ],
    }
  }

  const bar = (value: number) => `${(Math.min(value, MAX) / MAX) * 100}%`

  return (
    <ToolFrame title="Hirschsprung biopsy simulator" subtitle="Choose the disease extent and where the biopsy is taken. See what the pathologist would find and whether the specimen answers the question." icon={Scan}>
      <div className="space-y-5">
        <div className="flex flex-wrap gap-4">
          <div>
            <p className="eyebrow mb-2">Patient</p>
            <Segmented label="Disease extent" value={scenario} onChange={setScenario} size="sm" options={(Object.keys(scenarios) as Scenario[]).map((k) => ({ value: k, label: scenarios[k].label }))} />
          </div>
          <div>
            <p className="eyebrow mb-2">Biopsy</p>
            <Segmented label="Biopsy type" value={type} onChange={setType} size="sm" options={[{ value: 'suction', label: 'Suction' }, { value: 'full', label: 'Full thickness' }]} />
          </div>
          {type === 'suction' && (
            <label className="flex items-end gap-2 pb-1 text-[13px] text-fg">
              <input type="checkbox" checked={adequate} onChange={(e) => setAdequate(e.target.checked)} className="h-4 w-4 accent-[rgb(var(--primary-solid))]" />
              Adequate submucosa
            </label>
          )}
        </div>

        <div>
          <label htmlFor="hd-level" className="flex items-baseline justify-between">
            <span className="eyebrow">Biopsy level above the dentate line</span>
            <span className="text-lg font-bold text-fg tabular">{cm} cm</span>
          </label>
          <div className="relative mt-3 h-12 overflow-hidden rounded-xl border border-border">
            <div className="absolute inset-y-0 left-0 bg-success/25" style={{ width: '100%' }} />
            {s.agang > 0 && <div className="absolute inset-y-0 left-0 bg-danger/35" style={{ width: bar(s.agang) }} />}
            {s.agang > 0 && s.agang < MAX && <div className="absolute inset-y-0 bg-warning/40" style={{ left: bar(s.agang), width: bar(s.tz) }} />}
            <div className="absolute inset-y-0 left-0 bg-[repeating-linear-gradient(135deg,rgb(var(--subtle)/0.35)_0_4px,transparent_4px_8px)]" style={{ width: bar(2) }} />
            <div className="absolute inset-y-0 w-0.5 bg-fg" style={{ left: bar(cm) }} aria-hidden />
            <div className="absolute -top-0 left-1 text-[10px] font-medium text-fg/70">anus</div>
          </div>
          <input id="hd-level" type="range" min={0} max={MAX} step={0.5} value={cm} onChange={(e) => setCm(Number(e.target.value))} className="mt-2 w-full accent-[rgb(var(--primary-solid))]" />
          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-subtle">
            <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-[repeating-linear-gradient(135deg,rgb(var(--subtle)/0.6)_0_2px,transparent_2px_4px)]" /> physiologic hypoganglionic zone</span>
            <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-danger/50" /> aganglionic</span>
            <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-warning/60" /> transition zone</span>
            <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-success/40" /> ganglionated</span>
          </div>
          <p className="mt-2 text-xs text-muted">{s.note}</p>
        </div>

        <div
          className={cn(
            'rounded-xl border p-4',
            verdict.tone === 'ok' && 'border-success/40 bg-success-soft/50',
            verdict.tone === 'bad' && 'border-danger/40 bg-danger-soft/50',
            verdict.tone === 'warn' && 'border-warning/40 bg-warning-soft/60',
          )}
          aria-live="polite"
        >
          <p className={cn('text-[15px] font-semibold', verdict.tone === 'ok' ? 'text-success' : verdict.tone === 'bad' ? 'text-danger' : 'text-warning')}>{verdict.title}</p>
          <ul className="ml-4 mt-1.5 list-disc space-y-1 text-[13px] leading-relaxed text-fg/90">
            {verdict.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </div>
    </ToolFrame>
  )
}
