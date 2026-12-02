import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { cn } from '../../lib/utils'
import { ageSite, bands, type Band } from './ageSiteData'
import { ToolFrame } from './ToolFrame'

export default function AgeSiteNavigator() {
  const [siteId, setSiteId] = useState(ageSite[0].id)
  const [band, setBand] = useState<Band>('young')
  const site = ageSite.find((s) => s.id === siteId)!
  const matches = site.items.filter((d) => d.bands.includes(band))
  const others = site.items.filter((d) => !d.bands.includes(band))

  return (
    <ToolFrame title="Age × site differential" subtitle="Pick a site and an age band. Pediatric tumors are so age-restricted that these two facts alone shrink most differentials to a handful." icon={MapPin}>
      <div className="space-y-4">
        <div>
          <p className="eyebrow mb-2">Site</p>
          <div className="flex flex-wrap gap-1.5">
            {ageSite.map((s) => (
              <button key={s.id} onClick={() => setSiteId(s.id)} aria-pressed={s.id === siteId} className={cn('chip', s.id === siteId && 'border-primary/60 bg-primary-soft text-primary')}>
                {s.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow mb-2">Age</p>
          <div className="grid grid-cols-5 gap-1 rounded-xl bg-surface-2 p-1">
            {bands.map((b) => (
              <button
                key={b.id}
                onClick={() => setBand(b.id)}
                aria-pressed={band === b.id}
                className={cn('rounded-lg px-1 py-1.5 text-center transition-colors', band === b.id ? 'bg-surface shadow-sm ring-1 ring-border' : 'hover:bg-surface/60')}
              >
                <span className={cn('block text-[13px] font-medium', band === b.id ? 'text-primary' : 'text-fg')}>{b.label}</span>
                <span className="block text-[10.5px] text-subtle">{b.hint}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="rounded-xl border border-accent/25 bg-accent-soft/40 px-3 py-2 text-[13px] leading-relaxed text-fg/90">{site.tip}</p>

        <div aria-live="polite">
          <p className="eyebrow mb-2">
            Consider ({matches.length}) — roughly in order of frequency
          </p>
          {matches.length === 0 ? (
            <p className="text-sm text-muted">No common primary lesions at this site for this age — think metastasis or a rare entity.</p>
          ) : (
            <ol className="space-y-1.5">
              {matches.map((d, i) => (
                <li key={d.name} className="flex gap-3 rounded-xl border border-border bg-surface px-3 py-2">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-solid text-[11px] font-bold text-on-primary tabular">{i + 1}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-fg">
                      {d.link ? (
                        <Link to={d.link} className="hover:text-primary hover:underline">
                          {d.name}
                        </Link>
                      ) : (
                        d.name
                      )}
                    </p>
                    <p className="text-[12.5px] leading-relaxed text-muted">{d.clue}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
        {others.length > 0 && (
          <details className="rounded-xl border border-border">
            <summary className="cursor-pointer px-3 py-2 text-xs font-medium text-subtle">Less likely at this age ({others.length})</summary>
            <ul className="space-y-1 px-3 pb-3 text-[12.5px] text-muted">
              {others.map((d) => (
                <li key={d.name}>
                  <span className="font-medium text-fg">{d.name}</span> — {d.clue}
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </ToolFrame>
  )
}
