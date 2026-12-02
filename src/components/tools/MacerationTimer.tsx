import { useState } from 'react'
import { Hourglass } from 'lucide-react'
import { cn } from '../../lib/utils'
import { Inline } from '../content/Inline'
import { ToolFrame } from './ToolFrame'

/**
 * Minimum death-to-delivery intervals from Genest et al., Obstet Gynecol 1992
 * (II: placenta; III: external examination). Each finding sets a floor; the
 * most advanced finding present gives the best minimum estimate.
 */
interface Finding {
  id: string
  group: 'External examination' | 'Placental histology'
  label: string
  hours: number
}

const findings: Finding[] = [
  { id: 'desq1', group: 'External examination', label: 'Skin desquamation ≥ 1 cm in diameter', hours: 6 },
  { id: 'cord', group: 'External examination', label: 'Red-brown discoloration of the umbilical cord', hours: 6 },
  { id: 'desqRegion', group: 'External examination', label: 'Desquamation of face, back or abdomen', hours: 12 },
  { id: 'desq5', group: 'External examination', label: 'Desquamation of ≥ 5% of the body surface', hours: 18 },
  { id: 'brown', group: 'External examination', label: 'Moderate–severe desquamation or brown skin discoloration of the abdomen', hours: 24 },
  { id: 'mummy', group: 'External examination', label: 'Mummification (compressed, leathery fetus)', hours: 24 * 14 },
  { id: 'ivk', group: 'Placental histology', label: 'Intravascular karyorrhexis in villous capillaries', hours: 6 },
  { id: 'stem', group: 'Placental histology', label: 'Multifocal stem-vessel luminal abnormalities (obliteration)', hours: 48 },
  { id: 'fibrosis', group: 'Placental histology', label: 'Extensive villous fibrosis (avascular fibrotic terminal villi)', hours: 24 * 14 },
]

function format(hours: number) {
  if (hours >= 24 * 7) return `${Math.round(hours / 24 / 7)} weeks`
  if (hours >= 48) return `${Math.round(hours / 24)} days`
  return `${hours} hours`
}

export default function MacerationTimer() {
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const present = findings.filter((f) => checked[f.id])
  const floor = present.reduce((max, f) => Math.max(max, f.hours), 0)
  const driver = present.find((f) => f.hours === floor)

  return (
    <ToolFrame title="Stillbirth: time since death" subtitle="Tick what you see. Each finding sets a minimum interval between intrauterine death and delivery; combine external and placental findings." icon={Hourglass}>
      <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-4">
          {(['External examination', 'Placental histology'] as const).map((group) => (
            <fieldset key={group}>
              <legend className="eyebrow mb-2">{group}</legend>
              <ul className="space-y-1.5">
                {findings
                  .filter((f) => f.group === group)
                  .map((f) => (
                    <li key={f.id}>
                      <label className={cn('flex cursor-pointer items-start gap-3 rounded-xl border px-3 py-2 transition-colors', checked[f.id] ? 'border-primary bg-primary-soft/50' : 'border-border hover:border-border-strong')}>
                        <input
                          type="checkbox"
                          checked={Boolean(checked[f.id])}
                          onChange={(e) => setChecked((c) => ({ ...c, [f.id]: e.target.checked }))}
                          className="mt-0.5 h-4 w-4 shrink-0 accent-[rgb(var(--primary-solid))]"
                        />
                        <span className="flex-1 text-[13px] leading-relaxed text-fg">{f.label}</span>
                        <span className="shrink-0 rounded-full bg-surface-3 px-2 py-0.5 text-[11px] font-medium text-muted tabular">≥ {format(f.hours)}</span>
                      </label>
                    </li>
                  ))}
              </ul>
            </fieldset>
          ))}
        </div>
        <div className="space-y-3 lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-2xl border border-border bg-gradient-to-br from-primary-soft/60 to-accent-soft/40 p-5 text-center" aria-live="polite">
            <p className="eyebrow">Estimated minimum interval</p>
            <p className="mt-1 text-3xl font-bold text-fg tabular">{floor ? `≥ ${format(floor)}` : present.length ? '< 6 hours' : '—'}</p>
            <p className="mt-1 text-[13px] text-muted">
              {driver ? `Set by: ${driver.label.toLowerCase()}` : 'No maceration findings: consistent with death shortly before delivery (or intrapartum).'}
            </p>
          </div>
          <ul className="ml-4 list-disc space-y-1.5 text-[12.5px] leading-relaxed text-muted">
            <li>
              <Inline text="Placental changes start at fetal death and keep progressing while the placenta stays in utero, so they help most for long intervals [@genest-1992b]." />
            </li>
            <li>
              <Inline text="Organ histology adds a third clock: loss of nuclear basophilia advances organ by organ, starting in the kidney [@genest-1992a]." />
            </li>
            <li>
              <Inline text="These are minimums from one cohort; maceration speed varies with temperature, hydrops and infection. Report a range, not a time [@genest-1992c]." />
            </li>
          </ul>
        </div>
      </div>
    </ToolFrame>
  )
}
