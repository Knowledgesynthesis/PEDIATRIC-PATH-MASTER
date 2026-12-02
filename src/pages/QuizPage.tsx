import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CircleCheck, CircleX, Play, RotateCcw } from 'lucide-react'
import type { Question } from '../content/types'
import { moduleById, modules } from '../content/registry'
import { useProgress } from '../store/progress'
import { cn, shuffle } from '../lib/utils'
import { Button, PageHeader, ProgressBar, Segmented, Spinner } from '../components/ui/primitives'
import { QuestionCard } from '../components/practice/QuestionCard'
import { Inline } from '../components/content/Inline'

type Pool = 'all' | 'unseen' | 'weak'
type Size = '10' | '20' | 'all'

export default function QuizPage() {
  const [params, setParams] = useSearchParams()
  const [bank, setBank] = useState<Question[] | null>(null)
  const [scope, setScope] = useState<string>(params.get('module') ?? 'all')
  const [pool, setPool] = useState<Pool>('all')
  const [size, setSize] = useState<Size>('10')
  const [session, setSession] = useState<Question[] | null>(null)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, boolean>>({})
  const [round, setRound] = useState(0)
  const quiz = useProgress((s) => s.quiz)
  const recordAnswer = useProgress((s) => s.recordAnswer)

  useEffect(() => {
    import('../content/questions').then(({ questions }) => setBank(questions))
    document.title = 'Question bank · Pediatric Path Master'
  }, [])

  const candidates = useMemo(() => {
    if (!bank) return []
    let list = scope === 'all' ? bank : bank.filter((q) => q.module === scope)
    if (pool === 'unseen') list = list.filter((q) => !quiz[q.id])
    if (pool === 'weak') list = list.filter((q) => quiz[q.id] && !quiz[q.id].last)
    return list
  }, [bank, scope, pool, quiz])

  const start = (list: Question[], everything = false) => {
    const n = everything || size === 'all' ? list.length : Math.min(Number(size), list.length)
    setSession(shuffle(list).slice(0, n))
    setIndex(0)
    setAnswers({})
    setRound((r) => r + 1)
  }

  if (!bank) return <div className="px-6 py-10"><Spinner label="Loading questions" /></div>

  // Results
  if (session && index >= session.length) {
    const right = session.filter((q) => answers[q.id]).length
    const missed = session.filter((q) => !answers[q.id])
    const byModule = Object.entries(
      session.reduce<Record<string, { r: number; t: number }>>((acc, q) => {
        acc[q.module] = acc[q.module] ?? { r: 0, t: 0 }
        acc[q.module].t++
        if (answers[q.id]) acc[q.module].r++
        return acc
      }, {}),
    )
    return (
      <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-8 sm:pt-10">
        <PageHeader eyebrow="Results" title={`${right} / ${session.length} correct`} description={right === session.length ? 'Perfect set.' : `${Math.round((right / session.length) * 100)}% — review the misses below, then retry them.`} />
        <div className="mb-6 flex flex-wrap gap-2">
          {missed.length > 0 && (
            <Button onClick={() => start(missed, true)}>
              <RotateCcw className="h-4 w-4" aria-hidden /> Retry {missed.length} missed
            </Button>
          )}
          <Button variant="secondary" onClick={() => setSession(null)}>
            New set
          </Button>
        </div>
        <div className="mb-8 grid gap-2 sm:grid-cols-2">
          {byModule.map(([id, s]) => (
            <div key={id} className="rounded-xl border border-border bg-surface p-3">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-fg">{moduleById[id]?.short ?? id}</span>
                <span className="text-muted tabular">
                  {s.r}/{s.t}
                </span>
              </div>
              <ProgressBar value={(s.r / s.t) * 100} className="mt-2 h-1.5" />
            </div>
          ))}
        </div>
        {missed.length > 0 && (
          <section>
            <h2 className="mb-3 text-lg font-semibold text-fg">Review</h2>
            <ol className="space-y-3">
              {missed.map((q) => (
                <li key={q.id} className="rounded-2xl border border-border bg-surface p-4">
                  <p className="text-[14.5px] font-medium leading-relaxed text-fg">
                    <Inline text={q.stem} />
                  </p>
                  <p className="mt-2 flex items-start gap-2 text-sm text-success">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    <Inline text={q.options[q.answer]} />
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">
                    <Inline text={q.explanation} />
                  </p>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    )
  }

  // Active session
  if (session) {
    const q = session[index]
    const done = Object.keys(answers).length
    const right = Object.values(answers).filter(Boolean).length
    return (
      <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-8 sm:pt-10">
        <h1 className="sr-only">Question bank session</h1>
        <div className="mb-4 flex items-center justify-between text-sm text-muted">
          <span className="tabular">
            Question {index + 1} / {session.length}
          </span>
          <span className="flex items-center gap-3 tabular">
            <span className="flex items-center gap-1 text-success">
              <CircleCheck className="h-4 w-4" aria-hidden /> {right}
            </span>
            <span className="flex items-center gap-1 text-danger">
              <CircleX className="h-4 w-4" aria-hidden /> {done - right}
            </span>
            <button onClick={() => setSession(null)} className="text-xs text-subtle hover:text-fg">
              End
            </button>
          </span>
        </div>
        <ProgressBar value={(index / session.length) * 100} className="mb-6 h-1.5" />
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-card sm:p-6">
          <QuestionCard
            key={`${q.id}-${round}`}
            question={q}
            round={round}
            keyboard
            showModule
            onAnswer={(correct) => {
              setAnswers((a) => ({ ...a, [q.id]: correct }))
              recordAnswer(q.id, correct)
            }}
            onNext={() => setIndex((i) => i + 1)}
            nextLabel={index === session.length - 1 ? 'See results' : 'Next question'}
          />
        </div>
      </div>
    )
  }

  // Setup
  const seen = bank.filter((q) => quiz[q.id]).length
  const correctLast = bank.filter((q) => quiz[q.id]?.last).length
  return (
    <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-8 sm:pt-10">
      <PageHeader
        eyebrow="Test"
        title="Question bank"
        description={`${bank.length} board-style questions with explanations and sources. You have answered ${seen}; ${correctLast} were right on the latest attempt.`}
      />
      <div className="space-y-6 rounded-2xl border border-border bg-surface p-5 shadow-card sm:p-6">
        <div>
          <p className="eyebrow mb-2">Scope</p>
          <div className="flex flex-wrap gap-1.5">
            <button onClick={() => { setScope('all'); setParams({}) }} aria-pressed={scope === 'all'} className={cn('chip', scope === 'all' && 'border-primary/60 bg-primary-soft text-primary')}>
              All modules ({bank.length})
            </button>
            {modules.map((m) => {
              const n = bank.filter((q) => q.module === m.id).length
              if (!n) return null
              return (
                <button key={m.id} onClick={() => { setScope(m.id); setParams({ module: m.id }) }} aria-pressed={scope === m.id} className={cn('chip', scope === m.id && 'border-primary/60 bg-primary-soft text-primary')}>
                  {m.short} ({n})
                </button>
              )
            })}
          </div>
        </div>
        <div className="flex flex-wrap gap-6">
          <div>
            <p className="eyebrow mb-2">Pool</p>
            <Segmented label="Question pool" value={pool} onChange={setPool} options={[{ value: 'all', label: 'All' }, { value: 'unseen', label: 'Unseen' }, { value: 'weak', label: 'Missed last time' }]} />
          </div>
          <div>
            <p className="eyebrow mb-2">Length</p>
            <Segmented label="Set length" value={size} onChange={setSize} options={[{ value: '10', label: '10' }, { value: '20', label: '20' }, { value: 'all', label: 'All' }]} />
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-border pt-5">
          <p className="text-sm text-muted">{candidates.length} questions match.</p>
          <Button size="lg" disabled={candidates.length === 0} onClick={() => start(candidates)}>
            <Play className="h-4 w-4" aria-hidden /> Start
          </Button>
        </div>
      </div>
    </div>
  )
}
