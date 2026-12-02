import { useEffect, useMemo, useState } from 'react'
import { ExternalLink, Search } from 'lucide-react'
import { referenceList, refCitation, refUrl } from '../content/references'
import { normalize } from '../lib/utils'
import { PageHeader } from '../components/ui/primitives'

export default function ReferencesPage() {
  const [query, setQuery] = useState('')
  useEffect(() => {
    document.title = 'References · Pediatric Path Master'
  }, [])
  const sorted = useMemo(
    () => referenceList.slice().sort((a, b) => (a.book === b.book ? b.year - a.year : a.book ? -1 : 1)),
    [],
  )
  const q = normalize(query)
  const shown = q ? sorted.filter((r) => normalize(`${r.authors} ${r.title} ${r.source} ${r.year}`).includes(q)) : sorted

  return (
    <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-8 sm:pt-10">
      <PageHeader
        eyebrow="Evidence"
        title="References"
        description={`${referenceList.length} sources: WHO classifications (5th edition; 6th edition where published in 2026), consensus statements, staging systems and the primary studies behind specific claims. Journal links open a PubMed title search unless a DOI is given.`}
      />
      <label className="relative mb-6 block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" aria-hidden />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter by author, title, journal or year…" className="h-11 w-full rounded-xl border border-border bg-surface pl-9 pr-3 text-sm text-fg outline-none placeholder:text-subtle focus:border-primary" aria-label="Filter references" />
      </label>
      <ol className="space-y-2">
        {shown.map((r) => (
          <li key={r.key} id={`ref-${r.key}`} className="rounded-xl border border-border bg-surface px-4 py-3 text-[13.5px] leading-relaxed text-muted">
            {refCitation(r)}{' '}
            <a href={refUrl(r)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 font-medium text-primary hover:underline">
              {r.url ? 'Source' : 'PubMed'} <ExternalLink className="h-3 w-3" aria-hidden />
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}
