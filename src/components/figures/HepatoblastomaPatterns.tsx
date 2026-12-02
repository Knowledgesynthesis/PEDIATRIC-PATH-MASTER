import { useState } from 'react'
import { seeded } from '../../lib/utils'
import { Inline } from '../content/Inline'
import { HE, Nucleus, Panel, Slide, Stipple, dist, ring, scatter } from './histo'

const W = 300
const H = 210

function Fetal() {
  const rng = seeded(31)
  const cells: JSX.Element[] = []
  // trabeculae two cells thick separated by sinusoids
  for (let row = 0; row < 6; row++) {
    const y0 = 14 + row * 36
    for (let col = 0; col < 14; col++) {
      for (let k = 0; k < 2; k++) {
        const x = 12 + col * 21 + (row % 2) * 10 + (rng() - 0.5) * 2
        const y = y0 + k * 12 + Math.sin(col / 2 + row) * 3
        const clear = rng() > 0.45
        cells.push(
          <g key={`${row}-${col}-${k}`}>
            <rect x={x - 10} y={y - 6} width={20} height={12} rx={2} fill={clear ? HE.clear : '#e8a9c6'} stroke="#dba0bd" strokeWidth={0.6} />
            <Nucleus x={x} y={y} r={2.9} specks={false} fill={clear ? HE.nucleusPale : HE.nucleus} />
          </g>,
        )
      }
    }
  }
  const emh = [
    { x: 64, y: 162 },
    { x: 206, y: 90 },
    { x: 250, y: 196 },
  ]
  return (
    <Slide width={W} height={H} label="Fetal hepatoblastoma: thin trabeculae of light and dark cells">
      <rect width={W} height={H} fill="#f6dde9" />
      {cells}
      {emh.map((c, i) => (
        <g key={i}>
          {ring(c.x, c.y, 5, 6).map((p, j) => (
            <circle key={j} cx={p.x} cy={p.y} r={2.1} fill={HE.nucleusDark} />
          ))}
          <circle cx={c.x} cy={c.y} r={2.1} fill={HE.nucleusDark} />
        </g>
      ))}
    </Slide>
  )
}

function Embryonal() {
  const rng = seeded(43)
  const acini = scatter(rng, 9, { x: 15, y: 15, w: W - 30, h: H - 30 }, 52)
  const bg = scatter(rng, 260, { x: 0, y: 0, w: W, h: H }, 7.4, (p) => acini.every((a) => dist(p, a) > 17))
  return (
    <Slide width={W} height={H} label="Embryonal hepatoblastoma: crowded cells forming acini">
      <rect width={W} height={H} fill="#e7cde2" />
      <Stipple area={{ x: 0, y: 0, w: W, h: H }} count={200} seed={2} color="#b48ac0" />
      {bg.map((p, i) => (
        <Nucleus key={i} x={p.x} y={p.y} r={3.5} ry={2.5} rot={rng() * 180} fill={HE.nucleusDark} />
      ))}
      {acini.map((a, i) => (
        <g key={`a${i}`}>
          <circle cx={a.x} cy={a.y} r={4} fill={HE.lumen} />
          {ring(a.x, a.y, 10, 9).map((p, j) => (
            <Nucleus key={j} x={p.x} y={p.y} r={4} ry={2.4} rot={(p.angle * 180) / Math.PI} fill={HE.nucleusDark} />
          ))}
        </g>
      ))}
    </Slide>
  )
}

function SmallCell() {
  const rng = seeded(55)
  const pts = scatter(rng, 420, { x: 0, y: 0, w: W, h: H }, 6.3)
  return (
    <Slide width={W} height={H} label="Small cell undifferentiated pattern: sheets of small blue cells">
      <rect width={W} height={H} fill="#e4d2e6" />
      {pts.map((p, i) => (
        <Nucleus key={i} x={p.x} y={p.y} r={3.1} ry={2.7} rot={rng() * 180} fill={HE.nucleusDark} />
      ))}
    </Slide>
  )
}

const notes = {
  fetal: [
    'Thin trabeculae (2–3 cells) of small polygonal hepatocyte-like cells; alternating **clear (glycogen/lipid) and dark** cells give a “light-and-dark” pattern.',
    'Low N:C ratio; extramedullary hematopoiesis is common.',
    '**Well-differentiated fetal** (≤2 mitoses/10 HPF): pure WDF in a primarily resected tumor can be managed with surgery alone in COG protocols.',
  ],
  embryonal: [
    'Crowded cells with high N:C ratio and angulated nuclei, scant cytoplasm; acini, pseudorosettes, sheets.',
    'Recapitulates the liver at 6–8 weeks of gestation. Strong diffuse glypican-3; nuclear β-catenin.',
  ],
  scu: [
    'Sheets of small blue cells, often focal. Must be distinguished from metastatic small round cell tumors.',
    'Always stain **INI1 (SMARCB1)**: INI1-deficient tumors are rhabdoid tumors, not hepatoblastoma.',
  ],
}

export default function HepatoblastomaPatterns({ caption }: { caption?: string }) {
  const [active, setActive] = useState<'fetal' | 'embryonal' | 'scu'>('fetal')
  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
      <figcaption className="border-b border-border px-4 py-2.5 text-sm font-semibold text-fg">Hepatoblastoma epithelial patterns</figcaption>
      <div className="grid gap-3 p-3 sm:grid-cols-3">
        <Panel title="Fetal" active={active === 'fetal'} onClick={() => setActive('fetal')}>
          <Fetal />
        </Panel>
        <Panel title="Embryonal" active={active === 'embryonal'} onClick={() => setActive('embryonal')}>
          <Embryonal />
        </Panel>
        <Panel title="Small cell undifferentiated" active={active === 'scu'} onClick={() => setActive('scu')}>
          <SmallCell />
        </Panel>
      </div>
      <ul className="mx-3 mb-3 ml-7 list-disc space-y-1 rounded-xl text-[13px] leading-relaxed text-muted marker:text-subtle" aria-live="polite">
        {notes[active].map((n) => (
          <li key={n}>
            <Inline text={n} />
          </li>
        ))}
      </ul>
      {caption && <p className="border-t border-border px-4 py-2.5 text-xs leading-relaxed text-subtle">{caption}</p>}
    </figure>
  )
}
