import { useState } from 'react'
import { seeded } from '../../lib/utils'
import { Inline } from '../content/Inline'
import { HE, Nucleus, Panel, Slide, Spindle, Stipple, dist, ring, scatter, type Pt } from './histo'

const W = 300
const H = 210

function Embryonal() {
  const rng = seeded(77)
  const dense = (p: Pt) => p.y > 0.55 * H + Math.sin(p.x / 30) * 18
  const nuclei = [
    ...scatter(rng, 70, { x: 0, y: 0, w: W, h: H }, 9, dense),
    ...scatter(rng, 28, { x: 0, y: 0, w: W, h: H }, 20, (p) => !dense(p)),
  ]
  const blasts = [
    { x: 70, y: 60, rot: 18 },
    { x: 190, y: 45, rot: -12 },
    { x: 240, y: 100, rot: 30 },
    { x: 120, y: 160, rot: -20 },
    { x: 220, y: 180, rot: 8 },
  ]
  return (
    <Slide width={W} height={H} label="Embryonal rhabdomyosarcoma schematic">
      <rect width={W} height={H} fill={HE.myxoid} opacity={0.7} />
      <path d={`M0 ${0.55 * H} ${Array.from({ length: 31 }, (_, i) => `L${i * 10} ${0.55 * H + Math.sin((i * 10) / 30) * 18}`).join(' ')} L${W} ${H} L0 ${H}Z`} fill="#e9c0d6" opacity={0.8} />
      <Stipple area={{ x: 0, y: 0, w: W, h: H }} count={220} seed={3} color="#b9a6d6" />
      {nuclei.map((p, i) => (
        <Spindle key={i} x={p.x} y={p.y} len={4 + rng() * 2.5} width={2.6 + rng()} rot={rng() * 180} />
      ))}
      {blasts.map((b, i) => (
        <g key={i} transform={`rotate(${b.rot} ${b.x} ${b.y})`}>
          <path d={`M${b.x - 8} ${b.y - 6} Q${b.x + 10} ${b.y - 7} ${b.x + 26} ${b.y - 1} L${b.x + 26} ${b.y + 1} Q${b.x + 10} ${b.y + 6} ${b.x - 8} ${b.y + 6}Z`} fill={HE.muscle} />
          {[2, 7, 12, 17].map((dx) => (
            <line key={dx} x1={b.x + dx} y1={b.y - 4} x2={b.x + dx} y2={b.y + 4} stroke="#b9487e" strokeWidth={0.6} opacity={0.7} />
          ))}
          <Nucleus x={b.x - 3} y={b.y} r={4.2} ry={3.6} nucleolus />
        </g>
      ))}
    </Slide>
  )
}

function Alveolar() {
  const rng = seeded(91)
  const nests: { c: Pt; r: number }[] = [
    { c: { x: 70, y: 62 }, r: 44 },
    { c: { x: 195, y: 58 }, r: 46 },
    { c: { x: 115, y: 160 }, r: 46 },
    { c: { x: 245, y: 160 }, r: 40 },
  ]
  return (
    <Slide width={W} height={H} label="Alveolar rhabdomyosarcoma schematic">
      <rect width={W} height={H} fill={HE.collagen} />
      <Stipple area={{ x: 0, y: 0, w: W, h: H }} count={260} seed={5} color={HE.eosinDeep} />
      {nests.map(({ c, r }, i) => (
        <g key={i}>
          <circle cx={c.x} cy={c.y} r={r} fill={HE.lumen} />
          {ring(c.x, c.y, r - 6, Math.round(r * 0.55), rng, 2).map((p, j) => (
            <Nucleus key={j} x={p.x} y={p.y} r={4.6} ry={4} rot={rng() * 180} />
          ))}
          {scatter(rng, Math.round(r / 4), { x: c.x - r, y: c.y - r, w: 2 * r, h: 2 * r }, 12, (p) => dist(p, c) < r - 18).map((p, j) => (
            <Nucleus key={`f${j}`} x={p.x} y={p.y} r={4.6} ry={4.2} rot={rng() * 180} fill={HE.nucleusDark} />
          ))}
        </g>
      ))}
      <g>
        <circle cx={150} cy={108} r={14} fill={HE.eosin} />
        {ring(150, 108, 9, 9).map((p, j) => (
          <Nucleus key={j} x={p.x} y={p.y} r={3.2} />
        ))}
      </g>
    </Slide>
  )
}

const notes = {
  erms: {
    title: 'Embryonal RMS',
    points: [
      'Alternating hypocellular myxoid and cellular zones; spindle to round primitive cells.',
      'Rhabdomyoblasts: eosinophilic strap/tadpole cells, sometimes with cross-striations.',
      'Myogenin usually patchy; fusion-negative (no PAX3/7::FOXO1).',
      'Botryoid subtype: polypoid mucosal tumor with a subepithelial *cambium layer* — favorable.',
    ],
  },
  arms: {
    title: 'Alveolar RMS',
    points: [
      'Fibrovascular septa with discohesive round cells clinging to them and floating centrally.',
      'Solid pattern lacks septa — diagnosis then rests on diffuse myogenin and fusion testing.',
      'Wreath-like multinucleated giant cells are a helpful clue.',
      '**PAX3::FOXO1** or **PAX7::FOXO1**; fusion status, not pattern, drives risk group.',
    ],
  },
}

export default function RmsPatterns({ caption }: { caption?: string }) {
  const [active, setActive] = useState<'erms' | 'arms'>('erms')
  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
      <figcaption className="border-b border-border px-4 py-2.5 text-sm font-semibold text-fg">Embryonal vs alveolar rhabdomyosarcoma</figcaption>
      <div className="grid gap-3 p-3 sm:grid-cols-2">
        <Panel title="Embryonal" subtitle="Tap to compare" active={active === 'erms'} onClick={() => setActive('erms')}>
          <Embryonal />
        </Panel>
        <Panel title="Alveolar" subtitle="Tap to compare" active={active === 'arms'} onClick={() => setActive('arms')}>
          <Alveolar />
        </Panel>
      </div>
      <div className="mx-3 mb-3 rounded-xl border border-border bg-surface-2/60 p-4" aria-live="polite">
        <p className="text-sm font-semibold text-fg">{notes[active].title}</p>
        <ul className="ml-4 mt-2 list-disc space-y-1 text-[13px] leading-relaxed text-muted marker:text-subtle">
          {notes[active].points.map((p) => (
            <li key={p}>
              <Inline text={p} />
            </li>
          ))}
        </ul>
      </div>
      {caption && <p className="border-t border-border px-4 py-2.5 text-xs leading-relaxed text-subtle">{caption}</p>}
    </figure>
  )
}
