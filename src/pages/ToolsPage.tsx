import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { toolList } from '../components/tools/meta'
import { moduleById } from '../content/registry'
import { PageHeader } from '../components/ui/primitives'

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-8 sm:pt-10">
      <PageHeader eyebrow="Apply" title="Interactive tools" description="Each tool rehearses a decision pathologists make every week. They also live inside the modules where they belong." />
      <div className="grid gap-3 sm:grid-cols-2">
        {toolList.map((t) => (
          <Link key={t.id} to={`/tools/${t.id}`} className="group flex gap-4 rounded-2xl border border-border bg-surface p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lift">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <t.icon className="h-5 w-5" aria-hidden />
            </span>
            <span>
              <span className="flex items-center gap-2 font-semibold text-fg group-hover:text-primary">
                {t.title} <ArrowRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
              </span>
              <span className="mt-1 block text-[13.5px] leading-relaxed text-muted">{t.description}</span>
              <span className="mt-2 block text-xs text-subtle">From: {moduleById[t.module]?.title}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
