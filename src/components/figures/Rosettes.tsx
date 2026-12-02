import { useMemo, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { seeded } from '../../lib/utils'
import { Button } from '../ui/primitives'
import { HE, Fibrils, Nucleus, Panel, RBC, Slide, Stipple, dist, ring, scatter } from './histo'
import { cn } from '../../lib/utils'

const W = 240
const H = 190
const C = { x: 120, y: 95 }

type RosetteId = 'hw' | 'fw' | 'pv' | 'ep'

const info: Record<RosetteId, { name: string; center: string; seenIn: string; tip: string }> = {
  hw: {
    name: 'Homer Wright rosette',
    center: 'Tangle of neuropil (cell processes) — no lumen',
    seenIn: 'Neuroblastoma, medulloblastoma, pineoblastoma, olfactory neuroblastoma; occasionally retinoblastoma',
    tip: 'Fibrillary pink centre that is not empty → neuroblastic/neuronal differentiation.',
  },
  fw: {
    name: 'Flexner–Wintersteiner rosette',
    center: 'True lumen bounded by apical cytoplasm (a limiting membrane)',
    seenIn: 'Retinoblastoma (classic), pineoblastoma, medulloepithelioma',
    tip: 'Empty central lumen with a crisp border = attempted photoreceptor differentiation.',
  },
  pv: {
    name: 'Perivascular pseudorosette',
    center: 'Blood vessel, ringed by an anucleate zone of radiating processes',
    seenIn: 'Ependymoma (nearly universal); also medulloblastoma, central neurocytoma, astroblastoma',
    tip: 'Find the vessel, then the nucleus-free collar around it.',
  },
  ep: {
    name: 'True ependymal rosette',
    center: 'Central canal-like lumen lined by columnar ependymal cells, no fibrillary zone',
    seenIn: 'Ependymoma — highly specific but present in only a minority of cases',
    tip: 'Lumen + columnar epithelium recapitulating the central canal.',
  },
}

function Background({ seed, exclude }: { seed: number; exclude: number }) {
  const rng = seeded(seed)
  const pts = scatter(rng, 95, { x: 0, y: 0, w: W, h: H }, 9.5, (p) => dist(p, C) > exclude)
  return (
    <>
      <Stipple area={{ x: 0, y: 0, w: W, h: H }} count={260} seed={seed + 1} />
      {pts.map((p, i) => (
        <Nucleus key={i} x={p.x} y={p.y} r={3.6 + rng() * 0.8} ry={3.2 + rng() * 0.6} rot={rng() * 180} />
      ))}
    </>
  )
}

export function RosetteDrawing({ id }: { id: RosetteId }) {
  const rng = seeded(id.charCodeAt(0) * 97 + 11)
  if (id === 'hw') {
    return (
      <Slide width={W} height={H} label="Homer Wright rosette: nuclei around central neuropil">
        <Background seed={3} exclude={52} />
        <circle cx={C.x} cy={C.y} r={27} fill={HE.eosinPale} />
        <Fibrils cx={C.x} cy={C.y} radius={27} count={70} seed={7} />
        {ring(C.x, C.y, 34, 15, rng, 3).map((p, i) => (
          <Nucleus key={`a${i}`} x={p.x} y={p.y} r={4} ry={3.4} rot={(p.angle * 180) / Math.PI} />
        ))}
        {ring(C.x, C.y, 44, 18, rng, 4).map((p, i) => (
          <Nucleus key={`b${i}`} x={p.x} y={p.y} r={3.8} ry={3.3} rot={(p.angle * 180) / Math.PI} />
        ))}
      </Slide>
    )
  }
  if (id === 'fw') {
    return (
      <Slide width={W} height={H} label="Flexner–Wintersteiner rosette: columnar cells around a true lumen">
        <Background seed={5} exclude={50} />
        <circle cx={C.x} cy={C.y} r={33} fill={HE.eosin} />
        <circle cx={C.x} cy={C.y} r={10.5} fill={HE.lumen} stroke={HE.eosinDeep} strokeWidth={1.8} />
        {ring(C.x, C.y, 26, 14, rng, 1.5).map((p, i) => (
          <Nucleus key={i} x={p.x} y={p.y} r={6} ry={3.4} rot={(p.angle * 180) / Math.PI} />
        ))}
        {ring(C.x, C.y, 38, 16, rng, 3).map((p, i) => (
          <Nucleus key={`o${i}`} x={p.x} y={p.y} r={3.8} ry={3.3} rot={rng() * 180} />
        ))}
      </Slide>
    )
  }
  if (id === 'pv') {
    const spokes = Array.from({ length: 54 }, (_, i) => {
      const a = (i / 54) * Math.PI * 2
      return `M${(C.x + Math.cos(a) * 15).toFixed(1)} ${(C.y + Math.sin(a) * 15).toFixed(1)}L${(C.x + Math.cos(a) * 37).toFixed(1)} ${(C.y + Math.sin(a) * 37).toFixed(1)}`
    }).join('')
    return (
      <Slide width={W} height={H} label="Perivascular pseudorosette: tumor cells radiating to a central vessel">
        <Background seed={9} exclude={56} />
        <circle cx={C.x} cy={C.y} r={38} fill={HE.eosinPale} />
        <path d={spokes} stroke={HE.fibril} strokeWidth={0.8} />
        <circle cx={C.x} cy={C.y} r={14} fill="#f6dbe7" stroke={HE.eosinDeep} strokeWidth={1.5} />
        {[[-4, -3], [4, 2], [-2, 5], [5, -5], [0, 0]].map(([dx, dy], i) => (
          <RBC key={i} x={C.x + dx} y={C.y + dy} r={2.4} />
        ))}
        {ring(C.x, C.y, 14, 6).map((p, i) => (
          <Nucleus key={`e${i}`} x={p.x} y={p.y} r={3.2} ry={1.3} rot={(p.angle * 180) / Math.PI + 90} specks={false} fill={HE.nucleusDark} />
        ))}
        {ring(C.x, C.y, 45, 20, rng, 5).map((p, i) => (
          <Nucleus key={i} x={p.x} y={p.y} r={4.4} ry={3.4} rot={(p.angle * 180) / Math.PI} />
        ))}
      </Slide>
    )
  }
  return (
    <Slide width={W} height={H} label="True ependymal rosette: columnar cells around a central canal-like lumen">
      <Stipple area={{ x: 0, y: 0, w: W, h: H }} count={240} seed={13} />
      <Fibrils cx={C.x} cy={C.y} radius={120} count={160} seed={17} color={HE.eosinDeep} width={0.5} />
      {scatter(seeded(21), 70, { x: 0, y: 0, w: W, h: H }, 11, (p) => dist(p, C) > 48).map((p, i) => (
        <Nucleus key={i} x={p.x} y={p.y} r={4} ry={3.4} rot={i * 37} />
      ))}
      <circle cx={C.x} cy={C.y} r={30} fill={HE.eosin} />
      <circle cx={C.x} cy={C.y} r={15} fill={HE.lumen} stroke={HE.eosinDeep} strokeWidth={1.2} />
      {ring(C.x, C.y, 23, 16, rng, 1).map((p, i) => (
        <Nucleus key={`c${i}`} x={p.x} y={p.y} r={5.2} ry={2.8} rot={(p.angle * 180) / Math.PI} />
      ))}
    </Slide>
  )
}

const ids: RosetteId[] = ['hw', 'fw', 'pv', 'ep']

export default function Rosettes({ caption }: { caption?: string }) {
  const [mode, setMode] = useState<'learn' | 'quiz'>('learn')
  const [active, setActive] = useState<RosetteId>('hw')
  const [round, setRound] = useState(0)
  const [guess, setGuess] = useState<RosetteId | null>(null)
  const [score, setScore] = useState({ right: 0, total: 0 })
  const target = useMemo(() => ids[Math.floor(seeded(round * 7 + 3)() * ids.length)], [round])

  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2.5">
        <figcaption className="text-sm font-semibold text-fg">Rosettes and pseudorosettes</figcaption>
        <div className="flex gap-1 rounded-lg bg-surface-2 p-0.5 text-xs font-medium">
          {(['learn', 'quiz'] as const).map((m) => (
            <button
              key={m}
              onClick={() => {
                setMode(m)
                setGuess(null)
              }}
              className={cn('rounded-md px-2.5 py-1', mode === m ? 'bg-surface text-fg shadow-sm' : 'text-muted hover:text-fg')}
              aria-pressed={mode === m}
            >
              {m === 'learn' ? 'Learn' : 'Identify'}
            </button>
          ))}
        </div>
      </div>

      {mode === 'learn' ? (
        <div className="p-3">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {ids.map((id) => (
              <Panel key={id} title={info[id].name} active={active === id} onClick={() => setActive(id)}>
                <RosetteDrawing id={id} />
              </Panel>
            ))}
          </div>
          <div className="mt-3 rounded-xl border border-border bg-surface-2/60 p-4 text-sm" aria-live="polite">
            <p className="font-semibold text-fg">{info[active].name}</p>
            <dl className="mt-2 grid gap-1.5 text-[13px] leading-relaxed sm:grid-cols-[6.5rem_1fr]">
              <dt className="font-medium text-subtle">Centre</dt>
              <dd className="text-muted">{info[active].center}</dd>
              <dt className="font-medium text-subtle">Seen in</dt>
              <dd className="text-muted">{info[active].seenIn}</dd>
              <dt className="font-medium text-subtle">Spot it</dt>
              <dd className="text-muted">{info[active].tip}</dd>
            </dl>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 p-4 md:grid-cols-[1fr_1fr]">
          <div className="mx-auto w-full max-w-sm">
            <RosetteDrawing id={target} />
          </div>
          <div>
            <p className="text-sm font-medium text-fg">Which structure is this?</p>
            <div className="mt-3 grid gap-2">
              {ids.map((id) => {
                const picked = guess === id
                const right = guess && id === target
                return (
                  <button
                    key={id}
                    disabled={guess !== null}
                    onClick={() => {
                      setGuess(id)
                      setScore((s) => ({ right: s.right + (id === target ? 1 : 0), total: s.total + 1 }))
                    }}
                    className={cn(
                      'rounded-xl border px-3 py-2 text-left text-sm transition-colors',
                      !guess && 'border-border hover:border-primary/50 hover:bg-surface-2',
                      right && 'border-success/60 bg-success-soft/60',
                      picked && id !== target && 'border-danger/60 bg-danger-soft/60',
                      guess && !right && !picked && 'border-border opacity-60',
                    )}
                  >
                    {info[id].name}
                  </button>
                )
              })}
            </div>
            {guess && (
              <div className="mt-3 animate-fade-in text-[13px] leading-relaxed text-muted" aria-live="polite">
                <p className={cn('font-semibold', guess === target ? 'text-success' : 'text-danger')}>
                  {guess === target ? 'Correct.' : `It is a ${info[target].name.toLowerCase()}.`}
                </p>
                <p className="mt-1">{info[target].tip}</p>
              </div>
            )}
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-subtle tabular">
                Score {score.right}/{score.total}
              </span>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setRound((r) => r + 1)
                  setGuess(null)
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Next
              </Button>
            </div>
          </div>
        </div>
      )}
      {caption && <p className="border-t border-border px-4 py-2.5 text-xs leading-relaxed text-subtle">{caption}</p>}
    </figure>
  )
}
