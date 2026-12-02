import { seeded } from '../../lib/utils'
import { HE, HotspotFigure, Nucleus, RBC, Stipple, dist, ring, scatter } from './histo'

const W = 480
const H = 310
const SD = { x: 300, y: 150 }

export default function SchillerDuval({ caption }: { caption?: string }) {
  const rng = seeded(17)
  const cysts = scatter(rng, 26, { x: 0, y: 0, w: W, h: H }, 34, (p) => dist(p, SD) > 92).map((c) => ({ ...c, r: 7 + rng() * 11 }))
  const meshNuclei = scatter(rng, 150, { x: 0, y: 0, w: W, h: H }, 10, (p) => dist(p, SD) > 88 && cysts.every((c) => dist(p, c) > c.r + 2.5))
  const globules = [
    { x: 64, y: 250, r: 5 },
    { x: 92, y: 238, r: 3.6 },
    { x: 150, y: 46, r: 4.4 },
    { x: 420, y: 274, r: 4.8 },
  ]

  const drawing = (
    <>
      <rect width={W} height={H} fill="#f2d9e6" />
      <Stipple area={{ x: 0, y: 0, w: W, h: H }} count={420} seed={8} />
      {cysts.map((c, i) => (
        <g key={i}>
          <circle cx={c.x} cy={c.y} r={c.r} fill={HE.lumen} />
          {ring(c.x, c.y, c.r + 1.5, Math.max(4, Math.round(c.r / 2.2))).map((p, j) => (
            <Nucleus key={j} x={p.x} y={p.y} r={3} ry={1.8} rot={(p.angle * 180) / Math.PI + 90} specks={false} />
          ))}
        </g>
      ))}
      {meshNuclei.map((p, i) => (
        <Nucleus key={i} x={p.x} y={p.y} r={3.6} ry={2.8} rot={rng() * 180} nucleolus={i % 9 === 0} />
      ))}
      {/* Schiller–Duval body */}
      <circle cx={SD.x} cy={SD.y} r={78} fill="#f2d9e6" />
      <circle cx={SD.x} cy={SD.y} r={70} fill={HE.lumen} />
      {ring(SD.x, SD.y, 73, 36, rng, 1.5).map((p, i) => (
        <Nucleus key={`w${i}`} x={p.x} y={p.y} r={4.2} ry={2.6} rot={(p.angle * 180) / Math.PI + 90} />
      ))}
      <circle cx={SD.x} cy={SD.y} r={40} fill="#efc6d9" />
      {ring(SD.x, SD.y, 36, 24, rng, 2).map((p, i) => (
        <Nucleus key={`m${i}`} x={p.x} y={p.y} r={4.6} ry={3.6} rot={(p.angle * 180) / Math.PI} nucleolus={i % 5 === 0} />
      ))}
      <circle cx={SD.x} cy={SD.y} r={22} fill={HE.collagen} />
      <circle cx={SD.x} cy={SD.y} r={11} fill="#f7dfe9" stroke={HE.eosinDeep} strokeWidth={1.4} />
      {[[-3, -2], [3, 2], [-1, 4], [4, -4]].map(([dx, dy], i) => (
        <RBC key={i} x={SD.x + dx} y={SD.y + dy} r={2.3} />
      ))}
      {ring(SD.x, SD.y, 11, 5).map((p, i) => (
        <Nucleus key={`e${i}`} x={p.x} y={p.y} r={2.8} ry={1.2} rot={(p.angle * 180) / Math.PI + 90} specks={false} fill={HE.nucleusDark} />
      ))}
      {globules.map((g, i) => (
        <circle key={i} cx={g.x} cy={g.y} r={g.r} fill="#f06aa6" stroke="#c43c7d" strokeWidth={1} />
      ))}
    </>
  )

  return (
    <HotspotFigure
      title="Yolk sac tumor: Schiller–Duval body"
      label="Schematic of a Schiller–Duval body within reticular yolk sac tumor"
      width={W}
      height={H}
      drawing={drawing}
      caption={caption}
      hotspots={[
        { id: 'vessel', x: 300, y: 150, label: 'Central vessel', text: 'A fibrovascular core with a central capillary — the “glomeruloid” papilla.' },
        { id: 'mantle', x: 300, y: 112, label: 'Mantle of tumor cells', text: 'Primitive columnar cells with clear to amphophilic cytoplasm and vesicular nuclei cuffing the vessel.' },
        { id: 'space', x: 362, y: 104, label: 'Surrounding space', text: 'The papilla projects into a space lined by flattened tumor cells. Present in a minority of tumors — never required for the diagnosis.' },
        { id: 'reticular', x: 110, y: 130, label: 'Reticular/microcystic pattern', text: 'The most common pattern: a lace-like meshwork of microcysts. Other patterns: solid, glandular-alveolar, papillary, hepatoid, enteric, polyvesicular vitelline.' },
        { id: 'globules', x: 64, y: 250, label: 'Hyaline globules', text: 'Eosinophilic PAS-positive, diastase-resistant globules (AFP, α1-antitrypsin). Supportive, not specific.' },
      ]}
    />
  )
}
