import { Suspense } from 'react'
import { ArrowRight, Circle, CircleCheck, CircleX, Info, Sparkles } from 'lucide-react'
import type { Block, Entity } from '../../content/types'
import { cn } from '../../lib/utils'
import { Callout } from './Callout'
import { Inline } from './Inline'
import { FigureSlot } from '../figures/registry'
import { ToolSlot } from '../tools/registry'
import { Spinner } from '../ui/primitives'

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, index) => (
        <BlockView key={index} block={block} />
      ))}
    </div>
  )
}

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case 'p':
      return (
        <p className="text-[15px] leading-relaxed text-fg/90">
          <Inline text={block.text} />
        </p>
      )
    case 'list': {
      const ListTag = block.ordered ? 'ol' : 'ul'
      return (
        <ListTag
          className={cn(
            'ml-5 space-y-1.5 text-[15px] leading-relaxed text-fg/90 marker:text-subtle',
            block.ordered ? 'list-decimal' : 'list-disc',
          )}
        >
          {block.items.map((item, i) => (
            <li key={i} className="pl-1">
              <Inline text={item} />
            </li>
          ))}
        </ListTag>
      )
    }
    case 'table':
      return <DataTable head={block.head} rows={block.rows} caption={block.caption} />
    case 'callout':
      return <Callout tone={block.tone} title={block.title} body={block.body} />
    case 'compare':
      return <Compare columns={block.columns} />
    case 'flow':
      return <Flow steps={block.steps} title={block.title} />
    case 'entity':
      return <EntityCard entity={block.entity} />
    case 'defs':
      return (
        <dl className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
          {block.items.map(([term, definition]) => (
            <div key={term} className="grid gap-1 px-4 py-2.5 sm:grid-cols-[11rem_1fr] sm:gap-4">
              <dt className="text-sm font-semibold text-fg">
                <Inline text={term} />
              </dt>
              <dd className="text-sm leading-relaxed text-muted">
                <Inline text={definition} />
              </dd>
            </div>
          ))}
        </dl>
      )
    case 'figure':
      return (
        <Suspense fallback={<Spinner label="Loading figure" />}>
          <FigureSlot id={block.id} caption={block.caption} />
        </Suspense>
      )
    case 'tool':
      return (
        <Suspense fallback={<Spinner label="Loading tool" />}>
          <ToolSlot id={block.id} />
        </Suspense>
      )
  }
}

export function DataTable({ head, rows, caption }: { head: string[]; rows: string[][]; caption?: string }) {
  const wide = head.length > 3
  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-surface">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-surface-2">
              {head.map((cell, i) => (
                <th
                  key={i}
                  scope="col"
                  className={cn(
                    'whitespace-nowrap px-3 py-2.5 text-xs font-semibold uppercase tracking-wide text-subtle',
                    i === 0 && wide && 'sticky left-0 z-[1] bg-surface-2',
                  )}
                >
                  <Inline text={cell} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row, r) => (
              <tr key={r} className="align-top hover:bg-surface-2/50">
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={cn(
                      'px-3 py-2.5 leading-relaxed',
                      c === 0 ? 'font-medium text-fg' : 'text-muted',
                      c === 0 && wide && 'sticky left-0 z-[1] min-w-[8.5rem] bg-surface',
                    )}
                  >
                    <Inline text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && (
        <figcaption className="border-t border-border px-3 py-2 text-xs leading-relaxed text-subtle">
          <Inline text={caption} />
        </figcaption>
      )}
    </figure>
  )
}

const compareTone = {
  good: { icon: CircleCheck, bar: 'bg-success', title: 'text-success' },
  bad: { icon: CircleX, bar: 'bg-danger', title: 'text-danger' },
  neutral: { icon: Circle, bar: 'bg-border-strong', title: 'text-fg' },
  primary: { icon: Info, bar: 'bg-primary', title: 'text-primary' },
  accent: { icon: Sparkles, bar: 'bg-accent', title: 'text-accent' },
}

function Compare({ columns }: { columns: Extract<Block, { kind: 'compare' }>['columns'] }) {
  return (
    <div className={cn('grid gap-3', columns.length === 2 && 'sm:grid-cols-2', columns.length >= 3 && 'sm:grid-cols-2 lg:grid-cols-3')}>
      {columns.map((column) => {
        const tone = compareTone[column.tone ?? 'neutral']
        const Icon = tone.icon
        return (
          <div key={column.title} className="relative overflow-hidden rounded-xl border border-border bg-surface p-4 pt-5">
            <span className={cn('absolute inset-x-0 top-0 h-1', tone.bar)} aria-hidden />
            <h4 className={cn('mb-2 flex items-center gap-2 text-sm font-semibold', tone.title)}>
              <Icon className="h-4 w-4 shrink-0" aria-hidden />
              <Inline text={column.title} />
            </h4>
            <ul className="ml-4 list-disc space-y-1 text-sm leading-relaxed text-muted marker:text-subtle">
              {column.points.map((point, i) => (
                <li key={i}>
                  <Inline text={point} />
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}

function Flow({ steps, title }: { steps: string[]; title?: string }) {
  return (
    <div className="rounded-xl border border-border bg-surface-2/60 p-4">
      {title && <p className="eyebrow mb-3">{title}</p>}
      <ol className="flex flex-col gap-2 md:flex-row md:flex-wrap md:items-stretch">
        {steps.map((step, i) => (
          <li key={i} className="flex items-stretch gap-2 md:items-center">
            <div className="flex flex-1 items-start gap-2.5 rounded-lg border border-border bg-surface px-3 py-2 text-sm leading-snug text-fg shadow-card">
              <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-solid text-[11px] font-bold text-on-primary tabular">
                {i + 1}
              </span>
              <span>
                <Inline text={step} />
              </span>
            </div>
            {i < steps.length - 1 && (
              <ArrowRight className="hidden h-4 w-4 shrink-0 self-center text-subtle md:block" aria-hidden />
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

export function EntityCard({ entity }: { entity: Entity }) {
  return (
    <article className="overflow-hidden rounded-xl border border-border bg-surface shadow-card">
      <header className="flex flex-wrap items-start justify-between gap-2 border-b border-border bg-surface-2/60 px-4 py-3">
        <div>
          <h4 className="text-[15px] font-semibold text-fg">
            <Inline text={entity.name} />
          </h4>
          {entity.aka && (
            <p className="text-xs text-subtle">
              <Inline text={entity.aka} />
            </p>
          )}
        </div>
        {entity.tags && (
          <div className="flex flex-wrap gap-1.5">
            {entity.tags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>
      {entity.summary && (
        <p className="px-4 pt-3 text-sm leading-relaxed text-fg/90">
          <Inline text={entity.summary} />
        </p>
      )}
      <dl className="divide-y divide-border/70">
        {entity.rows.map(([label, value]) => (
          <div key={label} className="grid gap-0.5 px-4 py-2.5 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
            <dt className="pt-0.5 text-[11px] font-semibold uppercase tracking-wider text-subtle">{label}</dt>
            <dd className="text-sm leading-relaxed text-fg/90">
              <Inline text={value} />
            </dd>
          </div>
        ))}
      </dl>
    </article>
  )
}
