import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search } from 'lucide-react'
import type { GlossaryTerm } from '../content/types'
import { moduleById } from '../content/registry'
import { normalize } from '../lib/utils'
import { slug } from '../lib/search'
import { PageHeader, Spinner } from '../components/ui/primitives'
import { Inline } from '../components/content/Inline'

export default function GlossaryPage() {
  const [terms, setTerms] = useState<GlossaryTerm[] | null>(null)
  const [query, setQuery] = useState('')
  const { hash } = useLocation()

  useEffect(() => {
    import('../content/glossary').then((m) => setTerms(m.glossary.slice().sort((a, b) => a.term.localeCompare(b.term))))
    document.title = 'Glossary · Pediatric Path Master'
  }, [])

  useEffect(() => {
    if (!terms || !hash) return
    const el = document.getElementById(hash.slice(1))
    el?.scrollIntoView({ block: 'center' })
    el?.classList.add('ring-2', 'ring-primary/40')
    const t = window.setTimeout(() => el?.classList.remove('ring-2', 'ring-primary/40'), 2000)
    return () => window.clearTimeout(t)
  }, [terms, hash])

  const filtered = useMemo(() => {
    if (!terms) return []
    const q = normalize(query)
    return q ? terms.filter((t) => normalize(`${t.term} ${t.def}`).includes(q)) : terms
  }, [terms, query])

  if (!terms) return <div className="px-6 py-10"><Spinner label="Loading glossary" /></div>

  const groups = filtered.reduce<Record<string, GlossaryTerm[]>>((acc, t) => {
    const letter = t.term[0].toUpperCase().replace(/[^A-Z]/, '#')
    ;(acc[letter] ??= []).push(t)
    return acc
  }, {})

  return (
    <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-8 sm:pt-10">
      <PageHeader eyebrow="Reference" title="Glossary" description={`${terms.length} terms used across the course.`} />
      <label className="relative mb-6 block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" aria-hidden />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter terms…" className="h-11 w-full rounded-xl border border-border bg-surface pl-9 pr-3 text-sm text-fg outline-none placeholder:text-subtle focus:border-primary" aria-label="Filter glossary" />
      </label>
      <div className="space-y-6">
        {Object.entries(groups).map(([letter, list]) => (
          <section key={letter}>
            <h2 className="eyebrow mb-2">{letter}</h2>
            <dl className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
              {list.map((t) => (
                <div key={t.term} id={slug(t.term)} className="scroll-mt-24 px-4 py-3 transition-shadow">
                  <dt className="font-semibold text-fg">{t.term}</dt>
                  <dd className="mt-0.5 text-sm leading-relaxed text-muted">
                    <Inline text={t.def} />
                    {t.module && moduleById[t.module] && (
                      <Link to={`/${t.module}`} className="ml-2 text-xs text-primary hover:underline">
                        {moduleById[t.module].short} →
                      </Link>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        {filtered.length === 0 && <p className="text-sm text-muted">No terms match “{query}”.</p>}
      </div>
    </div>
  )
}
