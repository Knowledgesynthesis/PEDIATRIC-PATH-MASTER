import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookA, CornerDownLeft, FileText, FolderOpen, LayoutGrid, Search, Shapes, Wrench, X, Hash } from 'lucide-react'
import { getSearchIndex, peekSearchIndex, searchDocs, snippet, type DocType, type SearchDoc } from '../../lib/search'
import { cn } from '../../lib/utils'

const typeMeta: Record<DocType, { label: string; icon: typeof Search }> = {
  module: { label: 'Module', icon: LayoutGrid },
  section: { label: 'Section', icon: Hash },
  entity: { label: 'Entity', icon: Shapes },
  tool: { label: 'Tool', icon: Wrench },
  term: { label: 'Glossary', icon: BookA },
  case: { label: 'Case', icon: FolderOpen },
  page: { label: 'Page', icon: FileText },
}

const suggestions = ['Homer-Wright', 'NKX2.2', 'INPC', 'nephrogenic rest', 'chorioamnionitis', 'Hirschsprung', 'hepatoblastoma', 'DICER1']

/** Mounted only while open, so every opening starts with a clean query. */
export function SearchDialog({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const [docs, setDocs] = useState<SearchDoc[] | null>(() => peekSearchIndex())
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [pendingEnter, setPendingEnter] = useState(false)

  useEffect(() => {
    let alive = true
    if (!docs) getSearchIndex().then((d) => alive && setDocs(d)).catch(() => alive && setDocs([]))
    const id = window.setTimeout(() => inputRef.current?.focus(), 10)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      alive = false
      window.clearTimeout(id)
      document.body.style.overflow = previous
    }
    // run once per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const results = useMemo(() => (docs && query.trim() ? searchDocs(docs, query) : []), [docs, query])

  useEffect(() => setActive(0), [query])

  // Enter pressed before the index finished building: open the top hit as soon as it exists.
  useEffect(() => {
    if (!pendingEnter || !docs) return
    setPendingEnter(false)
    if (results[0]) {
      onClose()
      navigate(results[0].href)
    }
  }, [pendingEnter, docs, results, navigate, onClose])

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)
    el?.scrollIntoView({ block: 'nearest' })
  }, [active])

  const go = (d: SearchDoc) => {
    onClose()
    navigate(d.href)
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((i) => Math.min(i + 1, Math.max(results.length - 1, 0)))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      if (results[active]) go(results[active])
      else if (!docs && query.trim()) setPendingEnter(true)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center p-3 pt-[8vh] sm:p-6 sm:pt-[12vh]" role="dialog" aria-modal="true" aria-label="Search">
      <button className="absolute inset-0 bg-black/45 backdrop-blur-[2px]" aria-label="Close search" onClick={onClose} />
      <div className="relative flex max-h-[78vh] w-full max-w-2xl animate-scale-in flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-lift" onKeyDown={onKeyDown}>
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="h-5 w-5 shrink-0 text-subtle" aria-hidden />
          <input
            ref={inputRef}
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search entities, markers, genes, tools…"
            className="h-14 w-full bg-transparent text-base text-fg outline-none placeholder:text-subtle"
            aria-label="Search query"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `result-${active}` : undefined}
            autoComplete="off"
            spellCheck={false}
          />
          <button onClick={onClose} className="rounded-lg p-1.5 text-subtle hover:bg-surface-2 hover:text-fg" aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          {!docs && <p className="px-5 py-8 text-center text-sm text-subtle">Building index…</p>}
          {docs && !query.trim() && (
            <div className="px-5 py-5">
              <p className="eyebrow mb-3">Try</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button key={s} onClick={() => setQuery(s)} className="chip hover:border-primary/50 hover:text-primary">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {docs && query.trim() && results.length === 0 && (
            <p className="px-5 py-8 text-center text-sm text-subtle">No matches for “{query}”. Try a gene, marker or entity name.</p>
          )}
          {results.length > 0 && (
            <ul id="search-results" ref={listRef} role="listbox" className="p-2">
              {results.map((d, i) => {
                const meta = typeMeta[d.type]
                const Icon = meta.icon
                return (
                  <li key={d.id} id={`result-${i}`} data-index={i} role="option" aria-selected={i === active}>
                    <button
                      onClick={() => go(d)}
                      onMouseMove={() => setActive(i)}
                      className={cn('flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left', i === active ? 'bg-primary-soft/70' : 'hover:bg-surface-2')}
                    >
                      <Icon className={cn('mt-0.5 h-4 w-4 shrink-0', i === active ? 'text-primary' : 'text-subtle')} aria-hidden />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline gap-2">
                          <span className="truncate text-sm font-medium text-fg">{d.title}</span>
                          <span className="shrink-0 text-[11px] text-subtle">{d.context}</span>
                        </span>
                        {d.type !== 'module' && d.type !== 'page' && d.type !== 'case' && (
                          <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-muted">{snippet(d, query)}</span>
                        )}
                      </span>
                      {i === active && <CornerDownLeft className="mt-0.5 h-4 w-4 shrink-0 text-subtle" aria-hidden />}
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
        <div className="hidden items-center gap-4 border-t border-border px-4 py-2 text-[11px] text-subtle sm:flex">
          <span><kbd className="kbd">↑</kbd> <kbd className="kbd">↓</kbd> navigate</span>
          <span><kbd className="kbd">↵</kbd> open</span>
          <span><kbd className="kbd">esc</kbd> close</span>
        </div>
      </div>
    </div>
  )
}
