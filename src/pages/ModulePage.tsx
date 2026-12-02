import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookMarked, Check, Clock, Target, ListTree, ExternalLink } from 'lucide-react'
import { adjacentModules, getCachedModule, loadModule, moduleById, tracks } from '../content/registry'
import type { Block, ModuleContent } from '../content/types'
import { references, refCitation, refUrl } from '../content/references'
import { Blocks } from '../components/content/Blocks'
import { CiteContext, collectCitations, Inline } from '../components/content/Inline'
import { ModuleCheck } from '../components/practice/ModuleCheck'
import { Button, Spinner } from '../components/ui/primitives'
import { useProgress } from '../store/progress'
import { cn } from '../lib/utils'
import NotFound from './NotFound'

function blockStrings(block: Block): string[] {
  switch (block.kind) {
    case 'p':
      return [block.text]
    case 'list':
      return block.items
    case 'table':
      return [...block.head, ...block.rows.flat(), block.caption ?? '']
    case 'callout':
      return [block.title ?? '', ...(Array.isArray(block.body) ? block.body : [block.body])]
    case 'compare':
      return block.columns.flatMap((c) => [c.title, ...c.points])
    case 'flow':
      return [block.title ?? '', ...block.steps]
    case 'entity':
      return [block.entity.name, block.entity.aka ?? '', block.entity.summary ?? '', ...block.entity.rows.flat()]
    case 'defs':
      return block.items.flat()
    default:
      return []
  }
}

export default function ModulePage() {
  const { moduleId = '' } = useParams()
  const meta = moduleById[moduleId]
  const [content, setContent] = useState<ModuleContent | undefined>(() => getCachedModule(moduleId))
  const [failed, setFailed] = useState(false)
  const { hash } = useLocation()

  useEffect(() => {
    if (!meta) return
    let alive = true
    setFailed(false)
    setContent(getCachedModule(moduleId))
    loadModule(moduleId)
      .then((c) => alive && setContent(c))
      .catch(() => alive && setFailed(true))
    return () => {
      alive = false
    }
  }, [moduleId, meta])

  useEffect(() => {
    if (meta) document.title = `${meta.title} · Pediatric Path Master`
    return () => {
      document.title = 'Pediatric Path Master — learn pediatric pathology by pattern'
    }
  }, [meta])

  // Scroll to the requested anchor once the content exists.
  useEffect(() => {
    if (!content || !hash) return
    const id = decodeURIComponent(hash.slice(1))
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }), 30)
    return () => window.clearTimeout(t)
  }, [content, hash])

  const citeOrder = useMemo(() => {
    if (!content) return []
    const texts = [...content.mustKnow, ...content.sections.flatMap((s) => s.blocks.flatMap(blockStrings))]
    const order = collectCitations(texts)
    for (const key of content.refs ?? []) if (references[key] && !order.includes(key)) order.push(key)
    return order
  }, [content])

  const numberOf = useMemo(() => {
    const map = new Map(citeOrder.map((key, i) => [key, i + 1]))
    return (key: string) => map.get(key)
  }, [citeOrder])

  if (!meta) return <NotFound />

  const Icon = meta.icon
  const track = tracks.find((t) => t.id === meta.track)
  const { prev, next } = adjacentModules(meta.id)

  return (
    <CiteContext.Provider value={numberOf}>
      <div className="mx-auto flex max-w-6xl gap-10 px-4 pt-6 sm:px-8 sm:pt-10">
        <article className="min-w-0 max-w-[50rem] flex-1">
          <header className="mb-8">
            <div className="mb-4 flex items-center gap-3">
              <span className={cn('flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-sm', meta.hue)}>
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="eyebrow">{track?.title}</p>
                <p className="flex items-center gap-1.5 text-xs text-subtle">
                  <Clock className="h-3.5 w-3.5" aria-hidden /> ~{meta.minutes} min
                  {content && <> · {content.sections.length} sections</>}
                </p>
              </div>
            </div>
            <h1 className="text-balance text-[1.75rem] font-bold leading-tight tracking-tight text-fg sm:text-[2.1rem]">{meta.title}</h1>
            <p className="mt-2 max-w-prose text-pretty text-[15.5px] leading-relaxed text-muted">{meta.blurb}</p>
          </header>

          {failed && (
            <div className="rounded-xl border border-danger/30 bg-danger-soft/50 p-4 text-sm text-fg">
              This module could not be loaded. Check your connection and reload.
            </div>
          )}
          {!content && !failed && <Spinner label="Loading module" />}

          {content && (
            <>
              <div className="mb-10 grid gap-4 lg:grid-cols-[1fr_1.25fr]">
                <div className="rounded-2xl border border-border bg-surface p-5 shadow-card">
                  <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-fg">
                    <Target className="h-4 w-4 text-accent" aria-hidden /> After this module you can
                  </h2>
                  <ul className="space-y-2 text-sm leading-relaxed text-muted">
                    {content.objectives.map((o, i) => (
                      <li key={i} className="flex gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden />
                        <span>
                          <Inline text={o} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-primary/25 bg-gradient-to-br from-primary-soft/70 to-accent-soft/40 p-5">
                  <h2 className="mb-3 text-sm font-semibold text-primary">Must know</h2>
                  <ol className="space-y-2 text-sm leading-relaxed text-fg/90">
                    {content.mustKnow.map((m, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-solid text-[11px] font-bold text-on-primary tabular">
                          {i + 1}
                        </span>
                        <span>
                          <Inline text={m} />
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <MobileToc sections={content.sections} />

              <div className="space-y-12">
                {content.sections.map((section) => (
                  <section key={section.id} id={section.id} className="scroll-mt-20">
                    <h2 className="group mb-4 flex items-baseline gap-2 text-xl font-semibold tracking-tight text-fg">
                      <span>{section.title}</span>
                      <a href={`#${section.id}`} className="text-base text-subtle opacity-0 transition-opacity hover:text-primary group-hover:opacity-100" aria-label={`Link to ${section.title}`}>
                        #
                      </a>
                    </h2>
                    <Blocks blocks={section.blocks} />
                  </section>
                ))}
              </div>

              <div className="mt-14">
                <ModuleCheck key={meta.id} moduleId={meta.id} />
              </div>

              {citeOrder.length > 0 && (
                <section id="references" className="mt-12 scroll-mt-20">
                  <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-fg">
                    <BookMarked className="h-5 w-5 text-primary" aria-hidden /> References
                  </h2>
                  <ol className="space-y-2 text-[13px] leading-relaxed text-muted">
                    {citeOrder.map((key, i) => {
                      const ref = references[key]
                      return (
                        <li key={key} id={`ref-${key}`} className="flex scroll-mt-24 gap-2.5">
                          <span className="w-6 shrink-0 text-right font-semibold text-subtle tabular">{i + 1}.</span>
                          <span>
                            {refCitation(ref)}{' '}
                            <a href={refUrl(ref)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 text-primary hover:underline">
                              {ref.url ? 'source' : 'PubMed'} <ExternalLink className="h-3 w-3" aria-hidden />
                            </a>
                          </span>
                        </li>
                      )
                    })}
                  </ol>
                </section>
              )}

              <CompleteBar moduleId={meta.id} />

              <nav className="mt-6 grid gap-3 sm:grid-cols-2" aria-label="Module navigation">
                {prev ? (
                  <Link to={`/${prev.id}`} className="group rounded-2xl border border-border bg-surface p-4 shadow-card transition-colors hover:border-primary/50">
                    <span className="flex items-center gap-1 text-xs text-subtle">
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Previous
                    </span>
                    <span className="mt-1 block font-medium text-fg group-hover:text-primary">{prev.title}</span>
                  </Link>
                ) : (
                  <span />
                )}
                {next && (
                  <Link to={`/${next.id}`} className="group rounded-2xl border border-border bg-surface p-4 text-right shadow-card transition-colors hover:border-primary/50">
                    <span className="flex items-center justify-end gap-1 text-xs text-subtle">
                      Next <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    <span className="mt-1 block font-medium text-fg group-hover:text-primary">{next.title}</span>
                  </Link>
                )}
              </nav>
            </>
          )}
        </article>

        {content && <DesktopToc sections={content.sections} hasRefs={citeOrder.length > 0} />}
      </div>
    </CiteContext.Provider>
  )
}

function CompleteBar({ moduleId }: { moduleId: string }) {
  const done = useProgress((s) => Boolean(s.completed[moduleId]))
  const toggle = useProgress((s) => s.toggleComplete)
  return (
    <div className="mt-12 flex flex-col items-start justify-between gap-3 rounded-2xl border border-border bg-surface-2/60 p-4 sm:flex-row sm:items-center">
      <p className="text-sm text-muted">{done ? 'Marked complete. Your flashcards for this module are now in rotation.' : 'Finished reading? Mark it complete to track your path.'}</p>
      <Button variant={done ? 'secondary' : 'primary'} onClick={() => toggle(moduleId)}>
        <Check className="h-4 w-4" aria-hidden /> {done ? 'Completed' : 'Mark complete'}
      </Button>
    </div>
  )
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    if (!elements.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-80px 0px -65% 0px', threshold: 0 },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids.join('|')])
  return active
}

function DesktopToc({ sections, hasRefs }: { sections: ModuleContent['sections']; hasRefs: boolean }) {
  const ids = useMemo(() => [...sections.map((s) => s.id), 'check-yourself', ...(hasRefs ? ['references'] : [])], [sections, hasRefs])
  const active = useActiveSection(ids)
  return (
    <aside className="sticky top-20 hidden h-[calc(100dvh-6rem)] w-56 shrink-0 overflow-y-auto pb-8 xl:block" aria-label="On this page">
      <p className="eyebrow mb-3 flex items-center gap-1.5">
        <ListTree className="h-3.5 w-3.5" aria-hidden /> On this page
      </p>
      <ul className="space-y-0.5 border-l border-border text-[13px]">
        {sections.map((s) => (
          <TocLink key={s.id} id={s.id} label={s.title} active={active === s.id} />
        ))}
        <TocLink id="check-yourself" label="Check yourself" active={active === 'check-yourself'} />
        {hasRefs && <TocLink id="references" label="References" active={active === 'references'} />}
      </ul>
    </aside>
  )
}

function TocLink({ id, label, active }: { id: string; label: string; active: boolean }) {
  return (
    <li>
      <a
        href={`#${id}`}
        className={cn(
          '-ml-px block border-l-2 py-1 pl-3 leading-snug transition-colors',
          active ? 'border-primary font-medium text-primary' : 'border-transparent text-subtle hover:text-fg',
        )}
      >
        {label}
      </a>
    </li>
  )
}

function MobileToc({ sections }: { sections: ModuleContent['sections'] }) {
  return (
    <details className="group mb-10 rounded-2xl border border-border bg-surface xl:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium text-fg">
        <span className="flex items-center gap-2">
          <ListTree className="h-4 w-4 text-subtle" aria-hidden /> On this page ({sections.length})
        </span>
        <span className="text-subtle transition-transform group-open:rotate-90">›</span>
      </summary>
      <ul className="grid gap-0.5 border-t border-border p-2 text-sm sm:grid-cols-2">
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className="block rounded-lg px-3 py-1.5 text-muted hover:bg-surface-2 hover:text-fg">
              {s.title}
            </a>
          </li>
        ))}
        <li>
          <a href="#check-yourself" className="block rounded-lg px-3 py-1.5 text-primary hover:bg-surface-2">
            Check yourself
          </a>
        </li>
      </ul>
    </details>
  )
}
