import { seeded } from '../../lib/utils'
import { HE, HotspotFigure, Nucleus, RBC, Stipple, scatter } from './histo'

const W = 500
const H = 300

/** Central branching alveolar duct drawn as a smooth closed path. */
const DUCT =
  'M20 140 C70 118 120 112 170 120 C205 92 230 70 268 62 C292 58 300 82 280 96 C258 110 238 124 232 140 C260 150 300 142 336 128 C372 116 410 112 452 122 C470 128 470 150 450 156 C412 164 372 160 340 170 C300 182 266 196 246 222 C232 242 214 262 192 258 C176 254 182 232 194 214 C204 198 196 180 170 172 C126 164 76 168 24 168 C8 168 6 146 20 140 Z'

export default function HyalineMembranes({ caption }: { caption?: string }) {
  const rng = seeded(23)
  const slits = scatter(rng, 70, { x: 0, y: 0, w: W, h: H }, 26).map((p) => ({ ...p, rot: rng() * 180, len: 6 + rng() * 8 }))
  const septalNuclei = scatter(rng, 170, { x: 0, y: 0, w: W, h: H }, 11)
  const rbcs = scatter(rng, 70, { x: 0, y: 0, w: W, h: H }, 16)
  const drawing = (
    <>
      <rect width={W} height={H} fill="#eebfd4" />
      <Stipple area={{ x: 0, y: 0, w: W, h: H }} count={600} seed={6} color={HE.eosinDeep} />
      {slits.map((s, i) => (
        <ellipse key={i} cx={s.x} cy={s.y} rx={s.len} ry={1.8} fill={HE.lumen} transform={`rotate(${s.rot} ${s.x} ${s.y})`} />
      ))}
      {rbcs.map((p, i) => (
        <RBC key={i} x={p.x} y={p.y} r={2.1} />
      ))}
      {septalNuclei.map((p, i) => (
        <Nucleus key={i} x={p.x} y={p.y} r={3.2} ry={2.3} rot={rng() * 180} />
      ))}
      <path d={DUCT} fill={HE.lumen} stroke="#e0498e" strokeWidth={7} strokeLinejoin="round" />
      <path d={DUCT} fill="none" stroke="#f27fb3" strokeWidth={2.5} strokeLinejoin="round" opacity={0.9} />
      {/* dilated lymphatic */}
      <ellipse cx={430} cy={240} rx={30} ry={14} fill="#fbeef4" stroke="#d9a3bf" strokeWidth={1} />
    </>
  )
  return (
    <HotspotFigure
      title="Hyaline membrane disease (neonatal RDS)"
      label="Schematic of hyaline membranes lining a dilated alveolar duct with collapsed alveoli"
      width={W}
      height={H}
      drawing={drawing}
      caption={caption}
      hotspots={[
        { id: 'hm', x: 268, y: 62, label: 'Hyaline membranes', text: 'Brightly eosinophilic fibrin-rich membranes with necrotic epithelial debris lining **respiratory bronchioles and alveolar ducts**, forming over the first hours of life — rarely seen before ~4 h, well developed by 12–24 h. Their absence in a baby who died within a few hours does not exclude surfactant deficiency.' },
        { id: 'duct', x: 400, y: 138, label: 'Dilated alveolar duct', text: 'Distal airways stay open and dilated while the alveoli beyond them collapse.' },
        { id: 'atelectasis', x: 90, y: 230, label: 'Atelectatic airspaces', text: 'Surfactant deficiency → collapsed, slit-like saccules/alveoli with crowded septa.' },
        { id: 'lymph', x: 430, y: 240, label: 'Interstitial edema, dilated lymphatics', text: 'Common accompaniments; do not over-read as lymphangiectasia.' },
      ]}
    />
  )
}
