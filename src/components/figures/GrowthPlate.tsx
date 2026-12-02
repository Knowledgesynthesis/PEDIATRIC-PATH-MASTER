import { seeded } from '../../lib/utils'
import { HE, HotspotFigure, Nucleus, Stipple } from './histo'

const W = 460
const H = 320

export default function GrowthPlate({ caption }: { caption?: string }) {
  const rng = seeded(61)
  const reserve = Array.from({ length: 26 }, () => ({ x: 20 + rng() * 420, y: 14 + rng() * 52 }))
  const columns = Array.from({ length: 11 }, (_, i) => 30 + i * 39)
  const drawing = (
    <>
      <rect width={W} height={H} fill="#dcd2ec" />
      {/* reserve zone */}
      <Stipple area={{ x: 0, y: 0, w: W, h: 76 }} count={160} seed={3} color="#a996cc" />
      {reserve.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={5} fill="#f5effb" />
          <Nucleus x={p.x} y={p.y} r={2.4} specks={false} />
        </g>
      ))}
      {/* proliferative + hypertrophic columns */}
      {columns.map((x, c) => (
        <g key={c}>
          {Array.from({ length: 9 }, (_, k) => {
            const y = 84 + k * 9.5
            return (
              <g key={`p${k}`}>
                <ellipse cx={x} cy={y} rx={11} ry={3.6} fill="#f5effb" />
                <Nucleus x={x} y={y} r={4.4} ry={1.7} specks={false} />
              </g>
            )
          })}
          {Array.from({ length: 4 }, (_, k) => {
            const y = 184 + k * 17
            return (
              <g key={`h${k}`}>
                <rect x={x - 13} y={y - 7} width={26} height={14} rx={4} fill="#fbf7fd" stroke="#bba6d8" strokeWidth={0.8} />
                <Nucleus x={x} y={y} r={2.4} specks={false} fill={HE.nucleusPale} />
              </g>
            )
          })}
        </g>
      ))}
      {/* zone of provisional calcification */}
      <rect x={0} y={252} width={W} height={10} fill="#7c5fb0" opacity={0.75} />
      {/* primary spongiosa: bony trabeculae with osteoblasts */}
      <rect x={0} y={262} width={W} height={58} fill="#f3d9e6" />
      {columns.map((x, c) => (
        <g key={`t${c}`}>
          <rect x={x - 5} y={262} width={10} height={58} fill={HE.eosin} />
          {[272, 288, 304].map((y) => (
            <Nucleus key={y} x={x + 7} y={y} r={2.6} ry={1.8} specks={false} />
          ))}
        </g>
      ))}
      <Stipple area={{ x: 0, y: 262, w: W, h: 58 }} count={90} seed={9} color={HE.rbc} r={1.2} opacity={0.5} />
    </>
  )
  return (
    <HotspotFigure
      title="The physis (growth plate)"
      label="Schematic of growth plate zones from reserve cartilage to primary spongiosa"
      width={W}
      height={H}
      drawing={drawing}
      caption={caption}
      hotspots={[
        { id: 'reserve', x: 40, y: 40, label: 'Reserve (resting) zone', text: 'Small, scattered chondrocytes in abundant matrix — the stem-cell reservoir.' },
        { id: 'prolif', x: 69, y: 122, label: 'Proliferative zone', text: 'Flattened chondrocytes stacked in longitudinal columns; drives longitudinal growth.' },
        { id: 'hyper', x: 108, y: 210, label: 'Hypertrophic zone', text: 'Chondrocytes enlarge and become vacuolated, then undergo apoptosis. Widened in rickets and in physeal injury.' },
        { id: 'calc', x: 400, y: 257, label: 'Zone of provisional calcification', text: 'Mineralized cartilage septa invaded by capillaries; the template for bone.' },
        { id: 'spongiosa', x: 225, y: 300, label: 'Primary spongiosa', text: 'Osteoblasts lay woven bone on calcified cartilage cores. Brisk, orderly osteoblastic activity here and in callus can mimic osteosarcoma out of context.' },
      ]}
    />
  )
}
