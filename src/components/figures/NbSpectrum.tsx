import { seeded } from '../../lib/utils'
import { HE, Fibrils, Nucleus, Slide, Spindle, Stipple, dist, ring, scatter } from './histo'

const W = 260
const H = 180

export type NbStage = 'undifferentiated' | 'poorly' | 'differentiating' | 'ganglioneuroma'

export function NbDrawing({ stage }: { stage: NbStage }) {
  const rng = seeded(stage.length * 101 + 7)
  if (stage === 'undifferentiated') {
    const pts = scatter(rng, 330, { x: 0, y: 0, w: W, h: H }, 7)
    return (
      <Slide width={W} height={H} label="Undifferentiated neuroblastoma: sheets of small round cells without neuropil">
        <rect width={W} height={H} fill="#e6d3e6" />
        {pts.map((p, i) => (
          <Nucleus key={i} x={p.x} y={p.y} r={3.4} ry={3} rot={rng() * 180} fill={HE.nucleusDark} />
        ))}
      </Slide>
    )
  }
  if (stage === 'poorly') {
    const rosettes = [
      { x: 70, y: 60 },
      { x: 180, y: 120 },
    ]
    const pts = scatter(rng, 170, { x: 0, y: 0, w: W, h: H }, 8.8, (p) => rosettes.every((r) => dist(p, r) > 34))
    return (
      <Slide width={W} height={H} label="Poorly differentiated neuroblastoma: neuropil and Homer Wright rosettes">
        <Fibrils cx={130} cy={90} radius={170} count={420} seed={11} />
        {rosettes.map((r, i) => (
          <g key={i}>
            <circle cx={r.x} cy={r.y} r={17} fill={HE.eosinPale} />
            <Fibrils cx={r.x} cy={r.y} radius={16} count={30} seed={i + 3} />
            {ring(r.x, r.y, 23, 13).map((p, j) => (
              <Nucleus key={j} x={p.x} y={p.y} r={3.5} ry={3} rot={(p.angle * 180) / Math.PI} />
            ))}
          </g>
        ))}
        {pts.map((p, i) => (
          <Nucleus key={i} x={p.x} y={p.y} r={3.5} ry={3.1} rot={rng() * 180} />
        ))}
      </Slide>
    )
  }
  if (stage === 'differentiating') {
    const big = scatter(rng, 9, { x: 12, y: 12, w: W - 24, h: H - 24 }, 44)
    const pts = scatter(rng, 120, { x: 0, y: 0, w: W, h: H }, 10, (p) => big.every((b) => dist(p, b) > 16))
    return (
      <Slide width={W} height={H} label="Differentiating neuroblastoma: more than 5% differentiating neuroblasts in abundant neuropil">
        <Fibrils cx={130} cy={90} radius={170} count={520} seed={19} />
        {pts.map((p, i) => (
          <Nucleus key={i} x={p.x} y={p.y} r={3.5} ry={3.1} rot={rng() * 180} />
        ))}
        {big.map((b, i) => (
          <g key={`b${i}`}>
            <ellipse cx={b.x} cy={b.y} rx={13} ry={10} fill="#e98cb6" />
            <Nucleus x={b.x + 4} y={b.y - 1} r={5} ry={4.4} fill={HE.nucleusPale} specks={false} nucleolus />
          </g>
        ))}
      </Slide>
    )
  }
  const ganglia = [
    { x: 70, y: 58 },
    { x: 190, y: 120 },
    { x: 150, y: 40 },
  ]
  const spindles = scatter(rng, 70, { x: 0, y: 0, w: W, h: H }, 14, (p) => ganglia.every((g) => dist(p, g) > 26))
  return (
    <Slide width={W} height={H} label="Ganglioneuroma: Schwannian stroma with mature ganglion cells">
      <rect width={W} height={H} fill="#f1d3e2" />
      <Stipple area={{ x: 0, y: 0, w: W, h: H }} count={200} seed={2} />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M-10 ${i * 16} C60 ${i * 16 - 14} 120 ${i * 16 + 14} 270 ${i * 16 - 6}`} stroke="#e7b0c9" strokeWidth={5} fill="none" />
      ))}
      {spindles.map((p, i) => (
        <Spindle key={i} x={p.x} y={p.y} len={7.5} width={1.9} rot={(rng() - 0.5) * 30} fill={HE.nucleusPale} />
      ))}
      {ganglia.map((g, i) => (
        <g key={i}>
          <ellipse cx={g.x} cy={g.y} rx={17} ry={14} fill="#ea8cb8" />
          <Nucleus x={g.x + 4} y={g.y - 2} r={5.8} ry={5.2} fill={HE.nucleusPale} specks={false} nucleolus />
          {ring(g.x, g.y, 20, 7).map((p, j) => (
            <Nucleus key={j} x={p.x} y={p.y} r={2.8} ry={2} rot={(p.angle * 180) / Math.PI + 90} specks={false} />
          ))}
        </g>
      ))}
    </Slide>
  )
}

export default function NbSpectrum({ caption }: { caption?: string }) {
  const stages: [NbStage, string, string][] = [
    ['undifferentiated', 'Undifferentiated', 'No neuropil; needs IHC (PHOX2B) to classify'],
    ['poorly', 'Poorly differentiated', 'Neuropil, ≤5% differentiating cells'],
    ['differentiating', 'Differentiating', '>5% differentiating neuroblasts'],
    ['ganglioneuroma', 'Ganglioneuroma', 'Schwannian stroma-dominant; mature ganglion cells'],
  ]
  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
      <figcaption className="border-b border-border px-4 py-2.5 text-sm font-semibold text-fg">The neuroblastic maturation spectrum</figcaption>
      <div className="grid grid-cols-2 gap-3 p-3 lg:grid-cols-4">
        {stages.map(([id, title, sub]) => (
          <div key={id} className="overflow-hidden rounded-xl border border-border">
            <div className="p-1.5">
              <NbDrawing stage={id} />
            </div>
            <div className="border-t border-border px-3 py-2">
              <p className="text-sm font-semibold text-fg">{title}</p>
              <p className="text-xs leading-snug text-subtle">{sub}</p>
            </div>
          </div>
        ))}
      </div>
      {caption && <p className="border-t border-border px-4 py-2.5 text-xs leading-relaxed text-subtle">{caption}</p>}
    </figure>
  )
}
