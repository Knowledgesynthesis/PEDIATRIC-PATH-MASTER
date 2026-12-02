import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Check, Clock, FolderOpen, GalleryVerticalEnd, ListChecks, Repeat, Wrench } from 'lucide-react'
import { modules, tracks } from '../content/registry'
import { toolList } from '../components/tools/meta'
import { useProgress } from '../store/progress'
import { cn, seeded } from '../lib/utils'
import { LinkButton } from '../components/ui/primitives'
import { HE, Fibrils, Nucleus, Slide, Stipple, dist, ring, scatter } from '../components/figures/histo'

function HeroSlide() {
  const rng = seeded(2026)
  const rosettes = [
    { x: 120, y: 110 },
    { x: 300, y: 70 },
    { x: 260, y: 220 },
  ]
  const pts = scatter(rng, 260, { x: 0, y: 0, w: 420, h: 300 }, 9, (p) => rosettes.every((r) => dist(p, r) > 40))
  return (
    <Slide width={420} height={300} label="Synthetic H&E-style illustration of neuroblastoma with Homer Wright rosettes" className="drop-shadow-xl">
      <Stipple area={{ x: 0, y: 0, w: 420, h: 300 }} count={500} seed={4} />
      <Fibrils cx={210} cy={150} radius={260} count={500} seed={9} width={0.55} />
      {pts.map((p, i) => (
        <Nucleus key={i} x={p.x} y={p.y} r={3.8 + rng() * 0.7} ry={3.2 + rng() * 0.5} rot={rng() * 180} />
      ))}
      {rosettes.map((r, i) => (
        <g key={i}>
          <circle cx={r.x} cy={r.y} r={22} fill={HE.eosinPale} />
          <Fibrils cx={r.x} cy={r.y} radius={21} count={45} seed={i + 20} />
          {ring(r.x, r.y, 29, 15, rng, 3).map((p, j) => (
            <Nucleus key={j} x={p.x} y={p.y} r={4} ry={3.4} rot={(p.angle * 180) / Math.PI} />
          ))}
        </g>
      ))}
    </Slide>
  )
}

export default function Home() {
  const completed = useProgress((s) => s.completed)
  const quiz = useProgress((s) => s.quiz)
  const cards = useProgress((s) => s.cards)
  const casesDone = useProgress((s) => s.cases)
  const [counts, setCounts] = useState<{ q: number; c: number; f: number } | null>(null)

  useEffect(() => {
    Promise.all([import('../content/questions'), import('../content/cases'), import('../content/flashcards')]).then(([q, c, f]) =>
      setCounts({ q: q.questions.length, c: c.cases.length, f: f.flashcards.length }),
    )
  }, [])

  const doneCount = modules.filter((m) => completed[m.id]).length
  const nextModule = modules.find((m) => !completed[m.id])
  const answered = Object.values(quiz)
  const accuracy = answered.length ? Math.round((answered.filter((r) => r.last).length / answered.length) * 100) : null
  const due = useMemo(() => Object.values(cards).filter((c) => c.due <= Date.now()).length, [cards])
  const started = doneCount > 0 || answered.length > 0 || Object.keys(cards).length > 0

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-8 sm:pt-12">
      {/* Hero */}
      <section className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="eyebrow mb-3 text-primary">Pediatric pathology · residents & fellows</p>
          <h1 className="text-balance text-[2.1rem] font-bold leading-[1.1] tracking-tight text-fg sm:text-5xl">
            Master pediatric pathology, <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">pattern by pattern.</span>
          </h1>
          <p className="mt-4 max-w-xl text-pretty text-[16px] leading-relaxed text-muted">
            {modules.length} evidence-based modules aligned with the WHO 5th- and 2026 6th-edition classifications, {toolList.length} interactive tools,
            {counts ? ` ${counts.q} board-style questions, ${counts.c} case unknowns and ${counts.f} spaced-repetition flashcards` : ' board-style questions, case unknowns and spaced-repetition flashcards'} — every claim
            linked to its source.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton to={nextModule ? `/${nextModule.id}` : '/quiz'} size="lg">
              {doneCount === 0 ? 'Start the course' : nextModule ? `Continue: ${nextModule.short}` : 'Test yourself'} <ArrowRight className="h-4 w-4" aria-hidden />
            </LinkButton>
            <LinkButton to="/tools/srbct-solver" variant="outline" size="lg">
              Try the SRBCT solver
            </LinkButton>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-primary/20 via-accent/10 to-transparent blur-2xl" aria-hidden />
          <div className="rotate-[-1.5deg] rounded-2xl border border-border bg-surface p-2 shadow-lift">
            <HeroSlide />
            <p className="px-2 pb-1 pt-2 text-xs text-subtle">Synthetic illustration: Homer Wright rosettes in neuropil.</p>
          </div>
        </div>
      </section>

      {/* Progress */}
      {started && (
        <section className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4" aria-label="Your progress">
          <Stat icon={BookOpen} label="Modules completed" value={`${doneCount}/${modules.length}`} to="/" />
          <Stat icon={ListChecks} label="Question accuracy" value={accuracy === null ? '—' : `${accuracy}%`} hint={`${answered.length} answered`} to="/quiz" />
          <Stat icon={Repeat} label="Flashcards due" value={String(due)} to="/flashcards" />
          <Stat icon={FolderOpen} label="Cases solved" value={String(Object.values(casesDone).filter(Boolean).length)} to="/cases" />
        </section>
      )}

      {/* Method */}
      <section className="mt-14">
        <h2 className="text-xl font-semibold tracking-tight text-fg">How the course builds mastery</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { n: 1, title: 'Learn', text: 'Short modules: objectives, must-know list, tables, figures and citations.', to: modules[0] ? `/${modules[0].id}` : '/', icon: BookOpen },
            { n: 2, title: 'Apply', text: 'Interactive tools rehearse real decisions: panels, INPC, staging, biopsy adequacy.', to: '/tools', icon: Wrench },
            { n: 3, title: 'Test', text: 'Board-style questions and stepwise case unknowns with explanations.', to: '/practice', icon: ListChecks },
            { n: 4, title: 'Retain', text: 'Spaced-repetition flashcards resurface facts just before you forget them.', to: '/flashcards', icon: GalleryVerticalEnd },
          ].map((step) => (
            <Link key={step.n} to={step.to} className="group rounded-2xl border border-border bg-surface p-4 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <step.icon className="h-4 w-4" aria-hidden />
                </span>
                <span className="text-sm font-semibold text-fg">
                  {step.n}. {step.title}
                </span>
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{step.text}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Curriculum */}
      <section className="mt-14 space-y-10" aria-label="Curriculum">
        {tracks.map((track) => (
          <div key={track.id}>
            <div className="mb-4">
              <h2 className="text-xl font-semibold tracking-tight text-fg">{track.title}</h2>
              <p className="text-sm text-muted">{track.blurb}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {modules
                .filter((m) => m.track === track.id)
                .map((m) => {
                  const Icon = m.icon
                  const done = Boolean(completed[m.id])
                  const number = modules.indexOf(m) + 1
                  return (
                    <Link
                      key={m.id}
                      to={`/${m.id}`}
                      className="group relative flex gap-3 rounded-2xl border border-border bg-surface p-4 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lift"
                    >
                      <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm', m.hue)}>
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className="text-[11px] font-semibold text-subtle tabular">{String(number).padStart(2, '0')}</span>
                          <span className="truncate font-semibold text-fg group-hover:text-primary">{m.short}</span>
                          {done && (
                            <span className="ml-auto flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success text-white dark:text-black" aria-label="completed">
                              <Check className="h-3 w-3" />
                            </span>
                          )}
                        </span>
                        <span className="mt-1 line-clamp-2 block text-[13px] leading-relaxed text-muted">{m.blurb}</span>
                        <span className="mt-2 flex items-center gap-1 text-[11px] text-subtle">
                          <Clock className="h-3 w-3" aria-hidden /> {m.minutes} min
                        </span>
                      </span>
                    </Link>
                  )
                })}
            </div>
          </div>
        ))}
      </section>

      {/* Tools */}
      <section className="mt-14">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-fg">Interactive tools</h2>
            <p className="text-sm text-muted">Rehearse the decisions you will make at the microscope.</p>
          </div>
          <Link to="/tools" className="shrink-0 text-sm font-medium text-primary hover:underline">
            All tools →
          </Link>
        </div>
        <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {toolList.slice(0, 4).map((t) => (
            <Link key={t.id} to={`/tools/${t.id}`} className="group w-64 shrink-0 snap-start rounded-2xl border border-border bg-surface p-4 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 sm:w-auto">
              <t.icon className="h-5 w-5 text-primary" aria-hidden />
              <p className="mt-2 font-semibold text-fg group-hover:text-primary">{t.title}</p>
              <p className="mt-1 line-clamp-3 text-[13px] leading-relaxed text-muted">{t.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

function Stat({ icon: Icon, label, value, hint, to }: { icon: typeof BookOpen; label: string; value: string; hint?: string; to: string }) {
  return (
    <Link to={to} className="rounded-2xl border border-border bg-surface p-4 shadow-card transition-colors hover:border-primary/40">
      <Icon className="h-4 w-4 text-primary" aria-hidden />
      <p className="mt-2 text-2xl font-bold text-fg tabular">{value}</p>
      <p className="text-xs text-subtle">
        {label}
        {hint && ` · ${hint}`}
      </p>
    </Link>
  )
}
