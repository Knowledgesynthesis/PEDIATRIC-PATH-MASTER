import { seeded } from '../../lib/utils'
import { HE, HotspotFigure, Nucleus, RBC, Spindle, Stipple, dist, ring, scatter, type Pt } from './histo'

const W = 520
const H = 330

function blastemaCords(): { c: Pt; r: number }[] {
  const cords: { c: Pt; r: number }[] = []
  for (let i = 0; i <= 22; i++) {
    const t = i / 22
    cords.push({ c: { x: 30 + t * 150 + Math.sin(t * 9) * 22, y: 30 + t * 270 }, r: 27 })
  }
  for (let i = 0; i <= 8; i++) {
    const t = i / 8
    cords.push({ c: { x: 95 + t * 90, y: 120 + Math.sin(t * 5) * 18 }, r: 20 })
  }
  return cords
}

const tubules: Pt[] = [
  { x: 248, y: 62 },
  { x: 292, y: 150 },
  { x: 236, y: 205 },
  { x: 312, y: 248 },
  { x: 262, y: 292 },
]
const glomeruloid: Pt = { x: 333, y: 78 }

export default function WilmsTriphasic({ caption }: { caption?: string }) {
  const rng = seeded(42)
  const cords = blastemaCords()
  const inBlastema = (p: Pt) => cords.some(({ c, r }) => dist(p, c) < r)
  const blastemaNuclei = scatter(rng, 420, { x: 0, y: 0, w: 230, h: H }, 6.6, inBlastema)
  const stromaArea = (p: Pt) =>
    !inBlastema(p) && !tubules.some((t) => dist(p, t) < 22) && dist(p, glomeruloid) > 25
  const stromaNuclei = scatter(rng, 130, { x: 0, y: 0, w: W, h: H }, 13, stromaArea)

  const drawing = (
    <>
      <rect x={350} y={0} width={170} height={H} fill={HE.myxoid} opacity={0.55} />
      <Stipple area={{ x: 0, y: 0, w: W, h: H }} count={500} seed={4} />
      {cords.map(({ c, r }, i) => (
        <circle key={i} cx={c.x} cy={c.y} r={r} fill="#dcc6e0" />
      ))}
      {blastemaNuclei.map((p, i) => (
        <Nucleus key={i} x={p.x} y={p.y} r={3.3 + rng() * 0.6} ry={2.9 + rng() * 0.5} rot={rng() * 180} />
      ))}
      {stromaNuclei.map((p, i) => (
        <Spindle key={i} x={p.x} y={p.y} len={5.5} width={1.6} rot={18 + (rng() - 0.5) * 50} fill={HE.nucleusPale} />
      ))}
      {tubules.map((t, i) => (
        <g key={i}>
          <circle cx={t.x} cy={t.y} r={18} fill="#ebb5ce" />
          <circle cx={t.x} cy={t.y} r={6} fill={HE.lumen} />
          {ring(t.x, t.y, 12.5, 11).map((p, j) => (
            <Nucleus key={j} x={p.x} y={p.y} r={3.4} ry={2.3} rot={(p.angle * 180) / Math.PI} />
          ))}
        </g>
      ))}
      <g>
        <circle cx={glomeruloid.x} cy={glomeruloid.y} r={22} fill={HE.lumen} stroke="#ebb5ce" strokeWidth={3} />
        {ring(glomeruloid.x, glomeruloid.y, 22, 12).map((p, j) => (
          <Nucleus key={`b${j}`} x={p.x} y={p.y} r={2.8} ry={1.4} rot={(p.angle * 180) / Math.PI + 90} specks={false} />
        ))}
        <circle cx={glomeruloid.x - 2} cy={glomeruloid.y + 2} r={14} fill="#e7a9c6" />
        {scatter(seeded(9), 11, { x: glomeruloid.x - 14, y: glomeruloid.y - 12, w: 26, h: 28 }, 6, (p) => dist(p, { x: glomeruloid.x - 2, y: glomeruloid.y + 2 }) < 12).map((p, j) => (
          <Nucleus key={j} x={p.x} y={p.y} r={2.8} />
        ))}
        <RBC x={glomeruloid.x + 4} y={glomeruloid.y - 3} r={2} />
      </g>
      {[
        { x: 430, y: 236, rot: 12 },
        { x: 470, y: 262, rot: -8 },
        { x: 452, y: 292, rot: 20 },
      ].map((m, i) => (
        <g key={i} transform={`rotate(${m.rot} ${m.x} ${m.y})`}>
          <ellipse cx={m.x} cy={m.y} rx={24} ry={5.2} fill={HE.muscle} />
          {[-14, -9, -4, 1, 6, 11, 16].map((dx) => (
            <line key={dx} x1={m.x + dx} y1={m.y - 4.5} x2={m.x + dx} y2={m.y + 4.5} stroke="#b9487e" strokeWidth={0.6} opacity={0.7} />
          ))}
          <Nucleus x={m.x - 18} y={m.y} r={3.4} ry={2.8} />
        </g>
      ))}
    </>
  )

  return (
    <HotspotFigure
      title="Wilms tumor: the triphasic pattern"
      label="Schematic of Wilms tumor with blastema, epithelial tubules and stroma"
      width={W}
      height={H}
      drawing={drawing}
      caption={caption}
      hotspots={[
        { id: 'blastema', x: 112, y: 160, label: 'Blastema', text: 'Sheets, serpentine cords or nodules of crowded small round blue cells with overlapping nuclei and scant cytoplasm. Nuclear **WT1+**, CD56+. Most proliferative component; *blastemal-type* after pre-operative chemotherapy is high risk in SIOP.' },
        { id: 'tubule', x: 236, y: 205, label: 'Epithelium: tubules', text: 'Primitive tubules and rosette-like structures recapitulating nephrogenesis. WT1+, PAX8+, keratin+. Epithelial-predominant tumors often present at lower stage.' },
        { id: 'glom', x: 333, y: 78, label: 'Glomeruloid body', text: 'Abortive glomerulus: a tuft of cells within a Bowman-like space. A helpful clue to nephrogenic differentiation in a small blue cell tumor.' },
        { id: 'stroma', x: 410, y: 110, label: 'Stroma', text: 'Spindle cells in loose myxoid or fibroblastic stroma. Stromal-predominant tumors are associated with intralobar nephrogenic rests and WT1-related syndromes.' },
        { id: 'muscle', x: 470, y: 262, label: 'Heterologous skeletal muscle', text: 'Rhabdomyoblastic differentiation is common in Wilms stroma (desmin/myogenin+) — do not reroute to rhabdomyosarcoma when the tumor is intrarenal and triphasic.' },
      ]}
    />
  )
}
