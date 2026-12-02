import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CircleCheck, CircleX, ChevronRight } from 'lucide-react'
import type { CaseStudy } from '../content/types'
import { moduleById, tracks } from '../content/registry'
import { useProgress } from '../store/progress'
import { cn } from '../lib/utils'
import { PageHeader, Spinner } from '../components/ui/primitives'

const levelName = { 1: 'Core', 2: 'Intermediate', 3: 'Advanced' } as const

export default function CasesPage() {
  const [cases, setCases] = useState<CaseStudy[] | null>(null)
  const [level, setLevel] = useState<0 | 1 | 2 | 3>(0)
  const results = useProgress((s) => s.cases)

  useEffect(() => {
    import('../content/cases').then((m) => setCases(m.cases))
    document.title = 'Case unknowns · Pediatric Path Master'
  }, [])

  if (!cases) return <div className="px-6 py-10"><Spinner label="Loading cases" /></div>
  const solved = cases.filter((c) => results[c.id]).length
  const visible = cases.filter((c) => level === 0 || c.level === level)

  return (
    <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-8 sm:pt-10">
      <PageHeader eyebrow="Test" title="Case unknowns" description={`${cases.length} synthetic cases. Reveal the work-up one step at a time and commit to a diagnosis as early as you dare. Solved: ${solved}/${cases.length}.`} />
      <div className="mb-5 flex flex-wrap gap-1.5">
        {([0, 1, 2, 3] as const).map((l) => (
          <button key={l} onClick={() => setLevel(l)} aria-pressed={level === l} className={cn('chip', level === l && 'border-primary/60 bg-primary-soft text-primary')}>
            {l === 0 ? 'All levels' : levelName[l]}
          </button>
        ))}
      </div>
      <div className="space-y-8">
        {tracks.map((track) => {
          const list = visible.filter((c) => moduleById[c.module]?.track === track.id)
          if (!list.length) return null
          return (
            <section key={track.id}>
              <h2 className="eyebrow mb-3">{track.title}</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {list.map((c) => {
                  const result = results[c.id]
                  return (
                    <li key={c.id}>
                      <Link to={`/cases/${c.id}`} className="group flex h-full items-start gap-3 rounded-2xl border border-border bg-surface p-4 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40">
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold text-fg group-hover:text-primary">{c.title}</span>
                          </span>
                          <span className="mt-1 line-clamp-2 block text-[13px] leading-relaxed text-muted">{c.presentation}</span>
                          <span className="mt-2 flex items-center gap-2 text-[11px] text-subtle">
                            <span className="chip py-0">{levelName[c.level]}</span>
                            {moduleById[c.module]?.short}
                          </span>
                        </span>
                        {result === true && <CircleCheck className="h-5 w-5 shrink-0 text-success" aria-label="solved" />}
                        {result === false && <CircleX className="h-5 w-5 shrink-0 text-danger" aria-label="missed" />}
                        {result === undefined && <ChevronRight className="h-5 w-5 shrink-0 text-subtle" aria-hidden />}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}
