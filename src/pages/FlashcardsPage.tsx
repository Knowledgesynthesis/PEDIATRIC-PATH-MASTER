import { useEffect, useMemo, useState } from 'react'
import { Check, Layers, RotateCcw, X } from 'lucide-react'
import type { Flashcard } from '../content/types'
import { moduleById, modules } from '../content/registry'
import { useProgress } from '../store/progress'
import { cn, shuffle } from '../lib/utils'
import { Button, PageHeader, ProgressBar, Spinner } from '../components/ui/primitives'
import { Inline } from '../components/content/Inline'

const NEW_PER_SESSION = 20

export default function FlashcardsPage() {
  const [deck, setDeck] = useState<Flashcard[] | null>(null)
  const cards = useProgress((s) => s.cards)
  const completed = useProgress((s) => s.completed)
  const reviewCard = useProgress((s) => s.reviewCard)
  const [selected, setSelected] = useState<string[] | null>(null)
  const [queue, setQueue] = useState<Flashcard[] | null>(null)
  const [flipped, setFlipped] = useState(false)
  const [stats, setStats] = useState({ knew: 0, missed: 0 })

  useEffect(() => {
    import('../content/flashcards').then((m) => setDeck(m.flashcards))
    document.title = 'Flashcards · Pediatric Path Master'
  }, [])

  // Default selection: completed modules, else everything.
  useEffect(() => {
    if (selected !== null) return
    const done = modules.filter((m) => completed[m.id]).map((m) => m.id)
    setSelected(done.length ? done : modules.map((m) => m.id))
  }, [completed, selected])

  const inScope = useMemo(() => (deck && selected ? deck.filter((c) => selected.includes(c.module)) : []), [deck, selected])
  const now = Date.now()
  const dueCards = inScope.filter((c) => cards[c.id] && cards[c.id].due <= now)
  const newCards = inScope.filter((c) => !cards[c.id])
  const learned = inScope.filter((c) => (cards[c.id]?.box ?? 0) >= 3).length

  const startSession = () => {
    const due = dueCards.slice().sort((a, b) => cards[a.id].due - cards[b.id].due)
    setQueue([...due, ...shuffle(newCards).slice(0, NEW_PER_SESSION)])
    setFlipped(false)
    setStats({ knew: 0, missed: 0 })
  }

  const current = queue?.[0]

  const answer = (knew: boolean) => {
    if (!current || !queue) return
    reviewCard(current.id, knew)
    setStats((s) => ({ knew: s.knew + (knew ? 1 : 0), missed: s.missed + (knew ? 0 : 1) }))
    setFlipped(false)
    setQueue(knew ? queue.slice(1) : [...queue.slice(1), current])
  }

  useEffect(() => {
    if (!current) return
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        setFlipped((f) => !f)
      } else if (flipped && e.key === '1') answer(false)
      else if (flipped && e.key === '2') answer(true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (!deck || !selected) return <div className="px-6 py-10"><Spinner label="Loading flashcards" /></div>

  if (queue && current) {
    const total = stats.knew + stats.missed + queue.length
    return (
      <div className="mx-auto max-w-2xl px-4 pt-8 sm:px-8 sm:pt-10">
        <h1 className="sr-only">Flashcard session</h1>
        <div className="mb-3 flex items-center justify-between text-sm text-muted">
          <span>{moduleById[current.module]?.short}</span>
          <span className="tabular">{queue.length} left</span>
        </div>
        <ProgressBar value={((total - queue.length) / Math.max(total, 1)) * 100} className="mb-6 h-1.5" />
        <button
          onClick={() => setFlipped((f) => !f)}
          className="relative flex min-h-[16rem] w-full flex-col justify-center rounded-3xl border border-border bg-surface p-6 text-left shadow-lift transition-colors hover:border-primary/40 sm:p-8"
          aria-label={flipped ? 'Hide answer' : 'Show answer'}
        >
          <p className="eyebrow mb-3">{flipped ? 'Answer' : 'Prompt'}</p>
          <p key={flipped ? 'b' : 'f'} className="animate-fade-in text-lg font-medium leading-relaxed text-fg">
            <Inline text={flipped ? current.back : current.front} />
          </p>
          {!flipped && <p className="mt-6 text-xs text-subtle">Tap or press space to reveal</p>}
        </button>
        {flipped ? (
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Button variant="secondary" size="lg" onClick={() => answer(false)}>
              <X className="h-4 w-4 text-danger" aria-hidden /> Didn’t know <kbd className="kbd ml-1 hidden sm:inline-flex">1</kbd>
            </Button>
            <Button size="lg" onClick={() => answer(true)}>
              <Check className="h-4 w-4" aria-hidden /> Knew it <kbd className="kbd ml-1 hidden border-white/40 bg-white/10 text-inherit sm:inline-flex">2</kbd>
            </Button>
          </div>
        ) : (
          <Button size="lg" variant="outline" className="mt-4 w-full" onClick={() => setFlipped(true)}>
            Show answer
          </Button>
        )}
      </div>
    )
  }

  if (queue && !current) {
    return (
      <div className="mx-auto max-w-2xl px-4 pt-8 text-center sm:px-8 sm:pt-12">
        <Layers className="mx-auto h-10 w-10 text-primary" aria-hidden />
        <h1 className="mt-3 text-2xl font-bold text-fg">Session complete</h1>
        <p className="mt-1 text-muted">
          {stats.knew} recalled, {stats.missed} relearned. Cards you knew return in 1, 3, 7, 16 and 35 days.
        </p>
        <Button className="mt-6" onClick={() => setQueue(null)}>
          <RotateCcw className="h-4 w-4" aria-hidden /> Back to deck
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-8 sm:pt-10">
      <PageHeader eyebrow="Retain" title="Flashcards" description="Spaced repetition (Leitner boxes): cards you know come back at growing intervals, misses come back today. Progress stays on this device." />
      <div className="mb-6 grid grid-cols-3 gap-3">
        {[
          ['Due now', dueCards.length],
          ['New', newCards.length],
          ['Well learned', learned],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-border bg-surface p-4 text-center shadow-card">
            <p className="text-2xl font-bold text-fg tabular">{value}</p>
            <p className="text-xs text-subtle">{label}</p>
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-border bg-surface p-5 shadow-card">
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="eyebrow">Modules in this deck</p>
          <div className="flex gap-2 text-xs">
            <button className="text-primary hover:underline" onClick={() => setSelected(modules.map((m) => m.id))}>All</button>
            <button className="text-primary hover:underline" onClick={() => setSelected(modules.filter((m) => completed[m.id]).map((m) => m.id))}>Completed only</button>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {modules.map((m) => {
            const on = selected.includes(m.id)
            const n = deck.filter((c) => c.module === m.id).length
            if (!n) return null
            return (
              <button
                key={m.id}
                aria-pressed={on}
                onClick={() => setSelected(on ? selected.filter((id) => id !== m.id) : [...selected, m.id])}
                className={cn('chip', on && 'border-primary/60 bg-primary-soft text-primary')}
              >
                {m.short} · {n}
              </button>
            )
          })}
        </div>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
          <p className="text-sm text-muted">
            Session: {dueCards.length} due + {Math.min(NEW_PER_SESSION, newCards.length)} new
          </p>
          <Button size="lg" disabled={dueCards.length + newCards.length === 0} onClick={startSession}>
            Study now
          </Button>
        </div>
      </div>
    </div>
  )
}
