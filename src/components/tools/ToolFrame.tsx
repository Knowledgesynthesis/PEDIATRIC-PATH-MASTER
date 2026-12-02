import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

export function ToolFrame({ title, subtitle, icon: Icon, children }: { title: string; subtitle?: string; icon: LucideIcon; children: ReactNode }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-primary/25 bg-surface shadow-card" aria-label={title}>
      <header className="flex items-start gap-3 border-b border-border bg-gradient-to-r from-primary-soft/70 via-surface to-surface px-4 py-3 sm:px-5">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-solid text-on-primary">
          <Icon className="h-4 w-4" aria-hidden />
        </span>
        <div>
          <h3 className="text-[15px] font-semibold text-fg">
            {title} <span className="ml-1 rounded-full bg-primary-soft px-2 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-wider text-primary">Interactive</span>
          </h3>
          {subtitle && <p className="mt-0.5 text-[13px] leading-relaxed text-muted">{subtitle}</p>}
        </div>
      </header>
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  )
}
