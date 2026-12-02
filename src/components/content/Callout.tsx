import { Key, Lightbulb, ShieldAlert, Sparkles, TriangleAlert } from 'lucide-react'
import type { Tone } from '../../content/types'
import { cn } from '../../lib/utils'
import { Inline } from './Inline'

const tones: Record<Tone, { icon: typeof Lightbulb; label: string; box: string; title: string }> = {
  pearl: { icon: Lightbulb, label: 'Pearl', box: 'border-primary/25 bg-primary-soft/50', title: 'text-primary' },
  pitfall: { icon: TriangleAlert, label: 'Pitfall', box: 'border-warning/30 bg-warning-soft/60', title: 'text-warning' },
  key: { icon: Key, label: 'Key point', box: 'border-accent/25 bg-accent-soft/50', title: 'text-accent' },
  update: { icon: Sparkles, label: 'What changed', box: 'border-success/25 bg-success-soft/50', title: 'text-success' },
  danger: { icon: ShieldAlert, label: "Don't miss", box: 'border-danger/25 bg-danger-soft/50', title: 'text-danger' },
}

export function Callout({ tone, title, body }: { tone: Tone; title?: string; body: string | string[] }) {
  const style = tones[tone]
  const Icon = style.icon
  return (
    <div className={cn('rounded-xl border px-4 py-3', style.box)} role="note">
      <div className={cn('mb-1 flex items-center gap-2 text-sm font-semibold', style.title)}>
        <Icon className="h-4 w-4 shrink-0" aria-hidden />
        <span>{title ?? style.label}</span>
      </div>
      {Array.isArray(body) ? (
        <ul className="ml-6 list-disc space-y-1 text-[14.5px] leading-relaxed text-fg/90 marker:text-subtle">
          {body.map((item, i) => (
            <li key={i}>
              <Inline text={item} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-[14.5px] leading-relaxed text-fg/90">
          <Inline text={body} />
        </p>
      )}
    </div>
  )
}
