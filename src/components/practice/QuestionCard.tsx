import { useEffect, useMemo, useState } from 'react'
import { CircleCheck, CircleX } from 'lucide-react'
import type { Question } from '../../content/types'
import { moduleById } from '../../content/registry'
import { cn, seeded, shuffle } from '../../lib/utils'
import { Inline } from '../content/Inline'
import { Button } from '../ui/primitives'

function hash(text: string) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  return h >>> 0
}

export function QuestionCard({
  question,
  round = 0,
  onAnswer,
  onNext,
  nextLabel = 'Next question',
  showModule = false,
  keyboard = false,
}: {
  question: Question
  /** changes the option order on each new attempt */
  round?: number
  onAnswer?: (correct: boolean) => void
  onNext?: () => void
  nextLabel?: string
  showModule?: boolean
  /** enable 1–5 / Enter shortcuts (only on dedicated practice pages) */
  keyboard?: boolean
}) {
  const order = useMemo(
    () => shuffle(question.options.map((_, i) => i), seeded(hash(question.id) + round * 7919)),
    [question, round],
  )
  const [selected, setSelected] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    setSelected(null)
    setChecked(false)
  }, [question.id, round])

  const check = () => {
    if (selected === null || checked) return
    setChecked(true)
    onAnswer?.(selected === question.answer)
  }

  useEffect(() => {
    if (!keyboard) return
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return
      if (document.querySelector('[role="dialog"][aria-modal="true"]:not([aria-hidden="true"]) input')) return
      const n = Number(event.key)
      if (!checked && n >= 1 && n <= order.length) setSelected(order[n - 1])
      else if (event.key === 'Enter') {
        if (!checked) check()
        else onNext?.()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const correct = checked && selected === question.answer

  return (
    <div className="animate-fade-in">
      {showModule && moduleById[question.module] && <p className="eyebrow mb-2">{moduleById[question.module].short}</p>}
      <p className="text-[15.5px] font-medium leading-relaxed text-fg">
        <Inline text={question.stem} />
      </p>
      <ul className="mt-4 space-y-2" role="radiogroup" aria-label="Answer options">
        {order.map((optionIndex, position) => {
          const isSelected = selected === optionIndex
          const isAnswer = optionIndex === question.answer
          return (
            <li key={optionIndex}>
              <button
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={checked}
                onClick={() => setSelected(optionIndex)}
                className={cn(
                  'flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left text-sm leading-relaxed transition-colors',
                  !checked && (isSelected ? 'border-primary bg-primary-soft/60 text-fg' : 'border-border bg-surface text-fg/90 hover:border-border-strong hover:bg-surface-2'),
                  checked && isAnswer && 'border-success/60 bg-success-soft/70 text-fg',
                  checked && isSelected && !isAnswer && 'border-danger/60 bg-danger-soft/70 text-fg',
                  checked && !isSelected && !isAnswer && 'border-border bg-surface text-muted opacity-70',
                )}
              >
                <span
                  className={cn(
                    'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold',
                    isSelected && !checked ? 'border-primary bg-primary-solid text-on-primary' : 'border-border-strong text-subtle',
                  )}
                >
                  {String.fromCharCode(65 + position)}
                </span>
                <span className="flex-1 pt-0.5">
                  <Inline text={question.options[optionIndex]} />
                </span>
                {checked && isAnswer && <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-label="correct answer" />}
                {checked && isSelected && !isAnswer && <CircleX className="mt-0.5 h-5 w-5 shrink-0 text-danger" aria-label="your answer" />}
              </button>
            </li>
          )
        })}
      </ul>

      {checked ? (
        <div className="mt-4 animate-fade-in" aria-live="polite">
          <div className={cn('rounded-xl border px-4 py-3', correct ? 'border-success/30 bg-success-soft/50' : 'border-danger/30 bg-danger-soft/50')}>
            <p className={cn('mb-1 text-sm font-semibold', correct ? 'text-success' : 'text-danger')}>{correct ? 'Correct' : 'Not quite'}</p>
            <p className="text-sm leading-relaxed text-fg/90">
              <Inline text={question.explanation} />
              {question.refs?.length ? <Inline text={` [@${question.refs.join(';')}]`} /> : null}
            </p>
          </div>
          {onNext && (
            <div className="mt-4 flex justify-end">
              <Button onClick={onNext}>{nextLabel}</Button>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className={cn('hidden text-xs text-subtle', keyboard && 'sm:block')}>
            Keys <kbd className="kbd">1</kbd>–<kbd className="kbd">{order.length}</kbd> select · <kbd className="kbd">↵</kbd> check
          </p>
          <Button onClick={check} disabled={selected === null} className="ml-auto">
            Check answer
          </Button>
        </div>
      )}
    </div>
  )
}
