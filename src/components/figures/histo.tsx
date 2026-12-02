import { useId, useState, type ReactNode } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { cn, seeded } from '../../lib/utils'
import { Inline } from '../content/Inline'

/** H&E-like palette (slides look the same in light and dark themes, as real slides do). */
export const HE = {
  slide: '#f8eaf1',
  slideEdge: '#ecd3df',
  eosin: '#e6a3c3',
  eosinDeep: '#d47ba7',
  eosinPale: '#f3cfe0',
  collagen: '#e9b3cc',
  nucleus: '#4b3d91',
  nucleusDark: '#33286f',
  nucleusPale: '#8576c2',
  chromatin: '#241a57',
  rbc: '#d23a63',
  lumen: '#fffafc',
  fibril: '#c97aa3',
  myxoid: '#ddd3ec',
  muscle: '#e07fae',
  clear: '#fcf4f8',
}

export type Pt = { x: number; y: number }
export type Rect = { x: number; y: number; w: number; h: number }

/** Dart-throwing Poisson-disc-ish sampler. */
export function scatter(
  rng: () => number,
  count: number,
  area: Rect,
  minDist: number,
  accept: (p: Pt) => boolean = () => true,
  existing: Pt[] = [],
): Pt[] {
  const pts: Pt[] = []
  const all = existing.slice()
  let tries = 0
  while (pts.length < count && tries < count * 60) {
    tries++
    const p = { x: area.x + rng() * area.w, y: area.y + rng() * area.h }
    if (!accept(p)) continue
    if (all.some((q) => (q.x - p.x) ** 2 + (q.y - p.y) ** 2 < minDist * minDist)) continue
    pts.push(p)
    all.push(p)
  }
  return pts
}

export function ring(cx: number, cy: number, radius: number, n: number, rng?: () => number, jitter = 0): (Pt & { angle: number })[] {
  return Array.from({ length: n }, (_, i) => {
    const angle = (i / n) * Math.PI * 2 + (rng ? (rng() - 0.5) * 0.15 : 0)
    const r = radius + (rng ? (rng() - 0.5) * jitter : 0)
    return { x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r, angle }
  })
}

export const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y)

export function Nucleus({
  x,
  y,
  r,
  ry,
  rot = 0,
  fill = HE.nucleus,
  specks = true,
  nucleolus = false,
}: {
  x: number
  y: number
  r: number
  ry?: number
  rot?: number
  fill?: string
  specks?: boolean
  nucleolus?: boolean
}) {
  const rng = seeded(Math.round(x * 131 + y * 977))
  const h = ry ?? r
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      <ellipse cx={x} cy={y} rx={r} ry={h} fill={fill} />
      {specks &&
        Array.from({ length: 3 }, (_, i) => (
          <circle key={i} cx={x + (rng() - 0.5) * r} cy={y + (rng() - 0.5) * h} r={Math.max(0.5, r * 0.18)} fill={HE.chromatin} opacity={0.55} />
        ))}
      {nucleolus && <circle cx={x + r * 0.15} cy={y - h * 0.1} r={Math.max(0.8, r * 0.22)} fill="#b0306f" />}
    </g>
  )
}

export function RBC({ x, y, r = 2.6 }: Pt & { r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={HE.rbc} />
      <circle cx={x} cy={y} r={r * 0.4} fill="#e36b8b" />
    </g>
  )
}

/** Short wavy strokes = fibrillary neuropil / cell processes. */
export function Fibrils({ cx, cy, radius, count, seed, color = HE.fibril, width = 0.7 }: { cx: number; cy: number; radius: number; count: number; seed: number; color?: string; width?: number }) {
  const rng = seeded(seed)
  const paths: string[] = []
  for (let i = 0; i < count; i++) {
    const a = rng() * Math.PI * 2
    const d = Math.sqrt(rng()) * radius
    const x = cx + Math.cos(a) * d
    const y = cy + Math.sin(a) * d
    const len = 4 + rng() * 7
    const dir = rng() * Math.PI * 2
    const x2 = x + Math.cos(dir) * len
    const y2 = y + Math.sin(dir) * len
    const qx = (x + x2) / 2 + (rng() - 0.5) * 4
    const qy = (y + y2) / 2 + (rng() - 0.5) * 4
    paths.push(`M${x.toFixed(1)} ${y.toFixed(1)}Q${qx.toFixed(1)} ${qy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`)
  }
  return <path d={paths.join('')} stroke={color} strokeWidth={width} fill="none" strokeLinecap="round" opacity={0.9} />
}

/** Elongated nucleus with a faint cytoplasmic tail, e.g. fibroblast / Schwann / strap cell. */
export function Spindle({ x, y, len, width, rot, fill = HE.nucleus, cyto }: Pt & { len: number; width: number; rot: number; fill?: string; cyto?: string }) {
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      {cyto && <ellipse cx={x} cy={y} rx={len * 1.6} ry={width * 1.6} fill={cyto} opacity={0.85} />}
      <ellipse cx={x} cy={y} rx={len} ry={width} fill={fill} />
    </g>
  )
}

/** Background stippling so the slide reads as tissue rather than flat colour. */
export function Stipple({ area, count, seed, color = HE.eosin, r = 0.9, opacity = 0.35 }: { area: Rect; count: number; seed: number; color?: string; r?: number; opacity?: number }) {
  const rng = seeded(seed)
  let d = ''
  for (let i = 0; i < count; i++) {
    const x = area.x + rng() * area.w
    const y = area.y + rng() * area.h
    const rr = r * (0.5 + rng())
    d += `M${(x - rr).toFixed(1)} ${y.toFixed(1)}a${rr.toFixed(1)} ${rr.toFixed(1)} 0 1 0 ${(rr * 2).toFixed(1)} 0a${rr.toFixed(1)} ${rr.toFixed(1)} 0 1 0 ${(-rr * 2).toFixed(1)} 0`
  }
  return <path d={d} fill={color} opacity={opacity} />
}

export function Slide({ width, height, label, children, className }: { width: number; height: number; label: string; children: ReactNode; className?: string }) {
  const clip = useId()
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className={cn('block h-auto w-full', className)}>
      <defs>
        <clipPath id={clip}>
          <rect x={0} y={0} width={width} height={height} rx={14} />
        </clipPath>
        <radialGradient id={`${clip}-g`} cx="50%" cy="45%" r="75%">
          <stop offset="0%" stopColor={HE.slide} />
          <stop offset="100%" stopColor={HE.slideEdge} />
        </radialGradient>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width={width} height={height} fill={`url(#${clip}-g)`} />
        {children}
      </g>
    </svg>
  )
}

export interface Hotspot {
  id: string
  x: number
  y: number
  label: string
  text: string
}

/** Numbered markers drawn on top of a slide, with a legend that explains each one. */
export function HotspotFigure({
  title,
  width,
  height,
  drawing,
  hotspots,
  caption,
  label,
}: {
  title: string
  width: number
  height: number
  drawing: ReactNode
  hotspots: Hotspot[]
  caption?: string
  label: string
}) {
  const [active, setActive] = useState<string | null>(hotspots[0]?.id ?? null)
  const [showMarkers, setShowMarkers] = useState(true)
  const current = hotspots.find((h) => h.id === active)
  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
      <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-2.5">
        <figcaption className="text-sm font-semibold text-fg">{title}</figcaption>
        <button
          onClick={() => setShowMarkers((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-muted hover:bg-surface-2 hover:text-fg"
          aria-pressed={!showMarkers}
        >
          {showMarkers ? <EyeOff className="h-3.5 w-3.5" aria-hidden /> : <Eye className="h-3.5 w-3.5" aria-hidden />}
          {showMarkers ? 'Hide labels' : 'Show labels'}
        </button>
      </div>
      <div className="grid gap-0 md:grid-cols-[1.35fr_1fr]">
        <div className="relative bg-[#2a1d2a]/5 p-3">
          <Slide width={width} height={height} label={label}>
            {drawing}
            {showMarkers &&
              hotspots.map((h, i) => {
                const on = h.id === active
                return (
                  <g
                    key={h.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${i + 1}: ${h.label}`}
                    onClick={() => setActive(h.id)}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActive(h.id)}
                    className="cursor-pointer outline-none"
                  >
                    {on && <circle cx={h.x} cy={h.y} r={17} fill="none" stroke="#0369a1" strokeWidth={2} opacity={0.6} />}
                    <circle cx={h.x} cy={h.y} r={11} fill={on ? '#0369a1' : '#ffffff'} stroke="#0369a1" strokeWidth={2} />
                    <text x={h.x} y={h.y + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={on ? '#fff' : '#0369a1'} fontFamily="Inter Variable, system-ui, sans-serif">
                      {i + 1}
                    </text>
                  </g>
                )
              })}
          </Slide>
        </div>
        <div className="border-t border-border md:border-l md:border-t-0">
          <ol className="divide-y divide-border">
            {hotspots.map((h, i) => {
              const on = h.id === active
              return (
                <li key={h.id}>
                  <button
                    onClick={() => setActive(h.id)}
                    className={cn('flex w-full gap-3 px-4 py-2.5 text-left transition-colors', on ? 'bg-primary-soft/60' : 'hover:bg-surface-2')}
                    aria-expanded={on}
                  >
                    <span className={cn('mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold', on ? 'bg-primary-solid text-on-primary' : 'bg-surface-3 text-muted')}>
                      {i + 1}
                    </span>
                    <span className="min-w-0">
                      <span className={cn('block text-sm font-medium', on ? 'text-primary' : 'text-fg')}>{h.label}</span>
                      {on && (
                        <span className="mt-1 block animate-fade-in text-[13px] leading-relaxed text-muted">
                          <Inline text={h.text} />
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
          {current && <span className="sr-only" aria-live="polite">{current.label}</span>}
        </div>
      </div>
      {caption && (
        <p className="border-t border-border px-4 py-2.5 text-xs leading-relaxed text-subtle">
          <Inline text={caption} /> Synthetic schematic, not a photomicrograph.
        </p>
      )}
    </figure>
  )
}

/** Small labelled panel used in comparison figures. */
export function Panel({ title, subtitle, children, active, onClick }: { title: string; subtitle?: string; children: ReactNode; active?: boolean; onClick?: () => void }) {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag
      onClick={onClick}
      className={cn(
        'group block w-full overflow-hidden rounded-xl border bg-surface text-left transition-colors',
        active ? 'border-primary ring-2 ring-primary/30' : 'border-border',
        onClick && 'hover:border-primary/50',
      )}
    >
      <div className="p-2">{children}</div>
      <div className="border-t border-border px-3 py-2">
        <p className={cn('text-sm font-semibold', active ? 'text-primary' : 'text-fg')}>{title}</p>
        {subtitle && <p className="text-xs leading-snug text-subtle">{subtitle}</p>}
      </div>
    </Tag>
  )
}
