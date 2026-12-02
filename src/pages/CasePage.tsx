import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CircleCheck, CircleX, Eye, Lightbulb, TriangleAlert } from 'lucide-react'
import type { CaseStudy } from '../content/types'
import { moduleById } from '../content/registry'
import { useProgress } from '../store/progress'
import { cn, seeded, shuffle } from '../lib/utils'
import { Button, Spinner } from '../components/ui/primitives'
import { Inline } from '../components/content/Inline'
import NotFound from './NotFound'

export default function CasePage() {
  const { caseId } = useParams()
  const navigate = useNavigate()
  const [cases, setCases] = useState<CaseStudy[] | null>(null)
  const [revealed, setRevealed] = useState(0)
  const [choice, setChoice] = useState<number | null>(null)
  const recordCase = useProgress((s) => s.recordCase)

  useEffect(() => {
    import('../content/cases').then((m) => setCases(m.cases))
  }, [])

  useEffect(() => {
    setRevealed(0)
    setChoice(null)
    window.scrollTo({ top: 0 })
  }, [caseId])

  const item = cases?.find((c) => c.id === caseId)
  const order = useMemo(() => (item ? shuffle(item.options.map((_, i) => i), seeded(item.id.length * 131 + item.options.length)) : []), [item])

  useEffect(() => {
    if (item) document.title = `${item.title} · Case · Pediatric Path Master`
  }, [item])

  if (!cases) return <div className="px-6 py-10"><Spinner label="Loading case" /></div>
  if (!item) return <NotFound />

  const index = cases.indexOf(item)
  const next = cases[index + 1]
  const committed = choice !== null
  const correct = choice === item.answer
  const allRevealed = revealed >= item.steps.length

  const commit = (i: number) => {
    if (committed) return
    setChoice(i)
    setRevealed(item.steps.length)
    recordCase(item.id, i === item.answer)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 pt-6 sm:px-8 sm:pt-8">
      <Link to="/cases" className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-primary">
        <ArrowLeft className="h-4 w-4" aria-hidden /> All cases
      </Link>
      <p className="eyebrow">{moduleById[item.module]?.short} · Case {index + 1}</p>
      <h1 className="mt-1 text-2xl font-bold tracking-tight text-fg">{item.title}</h1>

      <div className="mt-6 space-y-3">
        <div className="rounded-2xl border border-border bg-surface p-4 shadow-card">
          <p className="eyebrow mb-1">Presentation</p>
          <p className="text-[15px] leading-relaxed text-fg">
            <Inline text={item.presentation} />
          </p>
        </div>
        {item.steps.slice(0, revealed).map((step) => (
          <div key={step.label} className="animate-fade-in rounded-2xl border border-border bg-surface p-4 shadow-card">
            <p className="eyebrow mb-1.5">{step.label}</p>
            <ul className="ml-4 list-disc space-y-1 text-[14.5px] leading-relaxed text-fg/90 marker:text-subtle">
              {step.items.map((line) => (
                <li key={line}>
                  <Inline text={line} />
                </li>
              ))}
            </ul>
          </div>
        ))}
        {!allRevealed && !committed && (
          <Button variant="outline" onClick={() => setRevealed((r) => r + 1)} className="w-full">
            <Eye className="h-4 w-4" aria-hidden /> Reveal {item.steps[revealed].label.toLowerCase()}
          </Button>
        )}
      </div>

      <section className="mt-6 rounded-2xl border border-primary/25 bg-surface p-5 shadow-card">
        <p className="font-semibold text-fg">
          <Inline text={item.question} />
        </p>
        {!committed && (
          <p className="mt-1 text-xs text-subtle">
            Commit whenever you are ready — revealed {revealed}/{item.steps.length} steps.
          </p>
        )}
        <ul className="mt-3 space-y-2">
          {order.map((i) => {
            const isAnswer = i === item.answer
            const picked = i === choice
            return (
              <li key={i}>
                <button
                  disabled={committed}
                  onClick={() => commit(i)}
                  className={cn(
                    'flex w-full items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm leading-relaxed transition-colors',
                    !committed && 'border-border hover:border-primary/50 hover:bg-surface-2',
                    committed && isAnswer && 'border-success/60 bg-success-soft/70',
                    committed && picked && !isAnswer && 'border-danger/60 bg-danger-soft/70',
                    committed && !picked && !isAnswer && 'border-border opacity-60',
                  )}
                >
                  <span className="flex-1">
                    <Inline text={item.options[i]} />
                  </span>
                  {committed && isAnswer && <CircleCheck className="h-5 w-5 shrink-0 text-success" aria-hidden />}
                  {committed && picked && !isAnswer && <CircleX className="h-5 w-5 shrink-0 text-danger" aria-hidden />}
                </button>
              </li>
            )
          })}
        </ul>
      </section>

      {committed && (
        <section className="mt-6 animate-fade-in space-y-3" aria-live="polite">
          <div className={cn('rounded-2xl border p-5', correct ? 'border-success/40 bg-success-soft/50' : 'border-danger/40 bg-danger-soft/50')}>
            <p className={cn('text-sm font-semibold', correct ? 'text-success' : 'text-danger')}>{correct ? 'Correct' : 'Not this time'}</p>
            <p className="mt-1 text-lg font-semibold text-fg">
              <Inline text={item.diagnosis} />
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-card">
            <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-fg">
              <Lightbulb className="h-4 w-4 text-primary" aria-hidden /> Teaching points
            </p>
            <ul className="ml-4 list-disc space-y-1.5 text-[14px] leading-relaxed text-fg/90 marker:text-subtle">
              {item.teaching.map((t) => (
                <li key={t}>
                  <Inline text={t} />
                </li>
              ))}
            </ul>
            {item.pitfall && (
              <p className="mt-3 flex gap-2 rounded-xl border border-warning/30 bg-warning-soft/60 px-3 py-2 text-[13.5px] leading-relaxed text-fg/90">
                <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden />
                <span>
                  <Inline text={item.pitfall} />
                </span>
              </p>
            )}
            {item.refs?.length ? (
              <p className="mt-3 text-xs text-subtle">
                Sources: <Inline text={`[@${item.refs.join(';')}]`} />
              </p>
            ) : null}
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <Link to={`/${item.module}`} className="inline-flex h-10 items-center rounded-xl px-3 text-sm font-medium text-primary hover:bg-primary-soft">
              Review {moduleById[item.module]?.short} →
            </Link>
            {next && (
              <Button onClick={() => navigate(`/cases/${next.id}`)}>
                Next case <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
            )}
          </div>
        </section>
      )}
    </div>
  )
}
