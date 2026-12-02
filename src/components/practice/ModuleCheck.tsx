import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ListChecks, RotateCcw } from 'lucide-react'
import type { Question } from '../../content/types'
import { useProgress } from '../../store/progress'
import { shuffle } from '../../lib/utils'
import { QuestionCard } from './QuestionCard'
import { Button } from '../ui/primitives'

/** "Check yourself" block at the end of each module: a short randomized set of that module's questions. */
export function ModuleCheck({ moduleId }: { moduleId: string }) {
  const [bank, setBank] = useState<Question[] | null>(null)
  const [round, setRound] = useState(0)
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const recordAnswer = useProgress((s) => s.recordAnswer)

  useEffect(() => {
    import('../../content/questions').then(({ questions }) => setBank(questions.filter((q) => q.module === moduleId)))
  }, [moduleId])

  const set = useMemo(() => (bank ? shuffle(bank).slice(0, 5) : []), [bank, round])

  if (!bank || set.length === 0) return null
  const done = index >= set.length

  return (
    <section id="check-yourself" className="scroll-mt-24 rounded-2xl border border-border bg-surface p-5 shadow-card sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-fg">
          <ListChecks className="h-5 w-5 text-primary" aria-hidden />
          Check yourself
        </h2>
        <span className="text-xs text-subtle tabular">
          {done ? `${score}/${set.length} correct` : `Question ${index + 1} of ${set.length}`}
        </span>
      </div>
      {done ? (
        <div className="text-center">
          <p className="text-3xl font-bold text-fg tabular">
            {score}/{set.length}
          </p>
          <p className="mt-1 text-sm text-muted">
            {score === set.length ? 'Clean sweep. Lock it in with flashcards.' : 'Review the explanations, then try a fresh set.'}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Button
              variant="secondary"
              onClick={() => {
                setRound((r) => r + 1)
                setIndex(0)
                setScore(0)
              }}
            >
              <RotateCcw className="h-4 w-4" aria-hidden /> New set
            </Button>
            <Link to={`/quiz?module=${moduleId}`} className="inline-flex h-10 items-center rounded-xl px-4 text-sm font-medium text-primary hover:bg-primary-soft">
              All {bank.length} questions for this module →
            </Link>
          </div>
        </div>
      ) : (
        <QuestionCard
          question={set[index]}
          round={round}
          onAnswer={(correct) => {
            recordAnswer(set[index].id, correct)
            if (correct) setScore((s) => s + 1)
          }}
          onNext={() => setIndex((i) => i + 1)}
          nextLabel={index === set.length - 1 ? 'See score' : 'Next question'}
        />
      )}
    </section>
  )
}
