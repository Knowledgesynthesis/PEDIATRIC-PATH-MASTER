import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, FlaskConical, RotateCcw, Sparkles } from 'lucide-react'
import { cn } from '../../lib/utils'
import { Button } from '../ui/primitives'
import {
  ages,
  markers,
  nextBestStain,
  presets,
  scoreEntities,
  sites,
  type AgeId,
  type MarkerId,
  type Observation,
  type SiteId,
} from './srbctData'
import { ToolFrame } from './ToolFrame'

export default function SrbctSolver() {
  const [obs, setObs] = useState<Partial<Record<MarkerId, Observation>>>({})
  const [site, setSite] = useState<SiteId | undefined>()
  const [age, setAge] = useState<AgeId | undefined>()
  const [open, setOpen] = useState<string | null>(null)

  const ranked = useMemo(() => scoreEntities(obs, site, age), [obs, site, age])
  const next = useMemo(() => nextBestStain(ranked, obs), [ranked, obs])
  const tested = Object.keys(obs).length
  const top = ranked[0]
  const maxP = ranked[0]?.probability ?? 1

  const set = (id: MarkerId, value: Observation | undefined) =>
    setObs((prev) => {
      const copy = { ...prev }
      if (value) copy[id] = value
      else delete copy[id]
      return copy
    })

  return (
    <ToolFrame
      title="SRBCT IHC solver"
      subtitle="Enter age, site and stain results. The ranking weighs every result against each tumor's typical profile — use it to plan and sanity-check a panel."
      icon={FlaskConical}
    >
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-subtle">Worked examples:</span>
        {presets.map((p) => (
          <button
            key={p.label}
            className="chip hover:border-primary/50 hover:text-primary"
            onClick={() => {
              setObs(p.obs)
              setSite(p.site)
              setAge(p.age)
              setOpen(null)
            }}
          >
            {p.label}
          </button>
        ))}
        {(tested > 0 || site || age) && (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setObs({})
              setSite(undefined)
              setAge(undefined)
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reset
          </Button>
        )}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.05fr_1fr]">
        <div className="space-y-4">
          <fieldset>
            <legend className="eyebrow mb-2">Age</legend>
            <div className="flex flex-wrap gap-1.5">
              {ages.map((a) => (
                <button key={a.id} onClick={() => setAge(age === a.id ? undefined : a.id)} aria-pressed={age === a.id} className={cn('chip', age === a.id && 'border-primary/60 bg-primary-soft text-primary')}>
                  {a.label}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="eyebrow mb-2">Site</legend>
            <div className="flex flex-wrap gap-1.5">
              {sites.map((s) => (
                <button key={s.id} onClick={() => setSite(site === s.id ? undefined : s.id)} aria-pressed={site === s.id} className={cn('chip', site === s.id && 'border-primary/60 bg-primary-soft text-primary')}>
                  {s.label}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="eyebrow mb-2">Stains ({tested} entered)</legend>
            <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border">
              {markers.map((m) => {
                const value = obs[m.id]
                return (
                  <li key={m.id} className="flex items-center justify-between gap-2 px-3 py-1.5">
                    <span className="text-[13px] text-fg">{m.label}</span>
                    <span className="flex shrink-0 gap-1" role="radiogroup" aria-label={m.label}>
                      {(['pos', 'neg'] as const).map((v) => (
                        <button
                          key={v}
                          role="radio"
                          aria-checked={value === v}
                          onClick={() => set(m.id, value === v ? undefined : v)}
                          className={cn(
                            'rounded-lg border px-2 py-0.5 text-xs font-medium transition-colors',
                            value === v
                              ? v === 'pos'
                                ? 'border-primary bg-primary-solid text-on-primary'
                                : 'border-border-strong bg-surface-3 text-fg'
                              : 'border-border text-subtle hover:text-fg',
                          )}
                        >
                          {v === 'pos' ? m.pos : m.neg}
                        </button>
                      ))}
                    </span>
                  </li>
                )
              })}
            </ul>
          </fieldset>
        </div>

        <div className="lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-xl border border-border bg-surface-2/50 p-3">
            <p className="eyebrow mb-2 px-1">{tested === 0 && !site && !age ? 'Prior (no data yet)' : 'Ranked differential'}</p>
            <ol className="space-y-1.5">
              {ranked.slice(0, 7).map((r, i) => {
                const expanded = open === r.entity.id
                const support = r.evidence.filter((e) => e.delta > 0).length
                const against = r.evidence.filter((e) => e.delta < 0).length
                return (
                  <li key={r.entity.id} className="rounded-lg bg-surface shadow-card">
                    <button className="w-full px-3 py-2 text-left" onClick={() => setOpen(expanded ? null : r.entity.id)} aria-expanded={expanded}>
                      <div className="flex items-center justify-between gap-2">
                        <span className={cn('text-sm font-medium', i === 0 && tested > 0 ? 'text-primary' : 'text-fg')}>
                          {i + 1}. {r.entity.name}
                        </span>
                        <span className="flex items-center gap-2 text-[11px] text-subtle tabular">
                          {tested > 0 && (
                            <>
                              <span className="text-success">+{support}</span>
                              <span className="text-danger">−{against}</span>
                            </>
                          )}
                          <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', expanded && 'rotate-180')} aria-hidden />
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-3">
                        <div className={cn('h-full rounded-full transition-[width] duration-500', i === 0 ? 'bg-primary-solid' : 'bg-border-strong')} style={{ width: `${Math.max(4, (r.probability / maxP) * 100)}%` }} />
                      </div>
                    </button>
                    {expanded && (
                      <div className="animate-fade-in border-t border-border px-3 py-2.5 text-[12.5px] leading-relaxed text-muted">
                        {r.evidence.length > 0 && (
                          <ul className="mb-2 space-y-0.5">
                            {r.evidence.map((ev) => (
                              <li key={ev.marker.id} className="flex justify-between gap-2">
                                <span>
                                  {ev.marker.label}: <strong className="text-fg">{ev.obs === 'pos' ? ev.marker.pos : ev.marker.neg}</strong>
                                  <span className="text-subtle"> (typical: {ev.expect ?? 'n/a'})</span>
                                </span>
                                <span className={cn('tabular', ev.delta > 0 ? 'text-success' : ev.delta < 0 ? 'text-danger' : 'text-subtle')}>
                                  {ev.delta > 0 ? 'supports' : ev.delta < 0 ? 'against' : 'neutral'}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                        <p>{r.entity.pearl}</p>
                        <p className="mt-1">
                          <span className="font-medium text-fg">Confirm:</span> {r.entity.confirm}
                        </p>
                        <Link to={r.entity.link} className="link mt-1 inline-block text-xs">
                          Read more →
                        </Link>
                      </div>
                    )}
                  </li>
                )
              })}
            </ol>
          </div>

          {next && (
            <div className="mt-3 rounded-xl border border-accent/30 bg-accent-soft/50 p-3 text-[13px] leading-relaxed">
              <p className="mb-1 flex items-center gap-1.5 font-semibold text-accent">
                <Sparkles className="h-4 w-4" aria-hidden /> Most informative next stain
              </p>
              <p className="text-fg">{next.marker.label}</p>
              <ul className="mt-1 space-y-0.5 text-muted">
                {next.ifPos && (
                  <li>
                    <span className="font-medium text-fg">{next.marker.pos}</span> fits {next.ifPos}
                  </li>
                )}
                {next.ifNeg && (
                  <li>
                    <span className="font-medium text-fg">{next.marker.neg}</span> fits {next.ifNeg}
                  </li>
                )}
              </ul>
            </div>
          )}
          {tested > 0 && top && (
            <p className="mt-3 text-xs leading-relaxed text-subtle">
              Typical profiles summarize WHO 2020–2026 and the cited series; real tumors deviate. Fusion or lineage-specific testing (in “Confirm”) closes the case.
            </p>
          )}
        </div>
      </div>
    </ToolFrame>
  )
}
