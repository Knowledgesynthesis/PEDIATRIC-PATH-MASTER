import { useState } from 'react'
import { cn } from '../../lib/utils'
import { Inline } from '../content/Inline'

type Zone = 'decidua' | 'ivs' | 'villi' | 'fetalVessels' | 'membranes' | 'cord'

const zones: Record<Zone, { title: string; pattern: string; lesions: string[] }> = {
  decidua: {
    title: 'Maternal spiral arteries & decidua',
    pattern: 'Maternal vascular malperfusion (MVM)',
    lesions: [
      '**Decidual arteriopathy**: fibrinoid necrosis/acute atherosis, mural hypertrophy, persistent muscularized basal-plate arteries.',
      'Villous **infarcts** (any infarct before term; >5% of parenchyma or central infarcts at term), **retroplacental hematoma** (abruption).',
      '**Accelerated villous maturation** (small, hypermature villi with increased syncytial knots before 37 weeks) and **distal villous hypoplasia**.',
      'Small-for-gestational-age placenta. Clinical correlates: preeclampsia, fetal growth restriction, preterm birth, stillbirth.',
    ],
  },
  ivs: {
    title: 'Intervillous space',
    pattern: 'Maternal immune / fibrinoid lesions',
    lesions: [
      '**Chronic histiocytic intervillositis**: CD68+ maternal histiocytes filling the intervillous space; high recurrence risk, FGR and loss.',
      '**Massive perivillous fibrin(oid) deposition / maternal floor infarction**: villi entrapped in fibrinoid; recurrence risk.',
      'Intervillous thrombi (fetomaternal hemorrhage marker).',
    ],
  },
  villi: {
    title: 'Villous parenchyma',
    pattern: 'Villous inflammation & maturation',
    lesions: [
      '**Villitis of unknown etiology (VUE)**: maternal CD8 T cells in villi; *high grade* = foci of >10 inflamed villi (patchy or diffuse); low grade = smaller foci.',
      'Infectious villitis: CMV (plasma cells, inclusions), syphilis, toxoplasma — think of it when villitis is plasmacytic or necrotizing.',
      '**Delayed villous maturation**: too few vasculosyncytial membranes for GA; diabetes, stillbirth risk.',
      'Chorangiosis, villous edema, nucleated RBCs (hypoxia marker).',
    ],
  },
  fetalVessels: {
    title: 'Chorionic plate & stem villous vessels',
    pattern: 'Fetal vascular malperfusion (FVM)',
    lesions: [
      'Thrombi in chorionic plate/stem vessels, intramural fibrin, vascular ectasia.',
      'Downstream **avascular villi** and **villous stromal-vascular karyorrhexis**.',
      '**High grade**: average >15 affected villi per slide (≥45 across 3 slides) or ≥2 occlusive/non-occlusive thrombi; record global vs segmental pattern.',
      'Associations: cord obstruction (long/hypercoiled cord, velamentous insertion), neonatal encephalopathy, stillbirth.',
    ],
  },
  membranes: {
    title: 'Membranes & chorionic plate',
    pattern: 'Maternal inflammatory response (ascending infection)',
    lesions: [
      '**Stage 1** acute subchorionitis/chorionitis → **stage 2** acute chorioamnionitis → **stage 3** necrotizing chorioamnionitis.',
      '**Grade 2 (severe)**: confluent neutrophils or subchorionic microabscesses.',
      'Also: meconium-laden macrophages, diffuse chorioamniotic hemosiderosis (chronic abruption).',
    ],
  },
  cord: {
    title: 'Umbilical cord',
    pattern: 'Fetal inflammatory response & cord lesions',
    lesions: [
      '**Stage 1** umbilical phlebitis or chorionic vasculitis → **stage 2** umbilical arteritis → **stage 3** necrotizing funisitis.',
      'Single umbilical artery (~0.5–1%): look for associated anomalies.',
      'Velamentous insertion, abnormal coiling (<10th/>90th centile), true knots, stricture, thrombosis.',
    ],
  },
}

export default function PlacentaMap({ caption }: { caption?: string }) {
  const [zone, setZone] = useState<Zone>('decidua')
  const z = zones[zone]
  const hit = (id: Zone) => ({
    onClick: () => setZone(id),
    onKeyDown: (e: React.KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && setZone(id),
    role: 'button',
    tabIndex: 0,
    'aria-label': zones[id].title,
    className: 'cursor-pointer outline-none',
    style: { opacity: zone === id ? 1 : 0.72, transition: 'opacity 150ms' },
  })

  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
      <figcaption className="border-b border-border px-4 py-2.5 text-sm font-semibold text-fg">
        Placental compartments → lesion families (Amsterdam framework)
      </figcaption>
      <div className="grid gap-4 p-4 md:grid-cols-[1.1fr_1fr]">
        <div>
          <svg viewBox="0 0 420 300" className="w-full" role="group" aria-label="Clickable placenta diagram">
            {/* membranes */}
            <g {...hit('membranes')}>
              <path d="M10 60 Q30 30 60 40 L360 40 Q392 30 410 60 L410 72 Q392 46 360 54 L60 54 Q30 46 10 72 Z" fill="#c7d2fe" stroke={zone === 'membranes' ? '#4338ca' : 'none'} strokeWidth={2} />
              <text x={30} y={28} fontSize={11} fill="currentColor" className="fill-current text-muted" fontFamily="Inter Variable, system-ui">membranes / chorionic plate</text>
            </g>
            {/* chorionic plate vessels */}
            <g {...hit('fetalVessels')}>
              <path d="M70 66 L350 66" stroke="#2563eb" strokeWidth={6} strokeLinecap="round" />
              <path d="M70 76 L350 76" stroke="#dc2626" strokeWidth={6} strokeLinecap="round" />
              {[110, 210, 310].map((x) => (
                <g key={x}>
                  <path d={`M${x} 76 L${x} 150`} stroke="#dc2626" strokeWidth={4} />
                  <path d={`M${x + 8} 66 L${x + 8} 150`} stroke="#2563eb" strokeWidth={4} />
                </g>
              ))}
              {zone === 'fetalVessels' && <rect x={64} y={58} width={292} height={98} rx={10} fill="none" stroke="#2563eb" strokeWidth={2} strokeDasharray="5 4" />}
            </g>
            {/* intervillous space */}
            <g {...hit('ivs')}>
              <rect x={40} y={84} width={340} height={150} rx={6} fill="#fbd5e0" stroke={zone === 'ivs' ? '#be185d' : 'none'} strokeWidth={2} />
              {[...Array(18)].map((_, i) => (
                <circle key={i} cx={60 + (i % 9) * 38} cy={200 + Math.floor(i / 9) * 18} r={2.6} fill="#e11d48" opacity={0.6} />
              ))}
            </g>
            {/* villous trees */}
            <g {...hit('villi')}>
              {[110, 210, 310].map((x) => (
                <g key={x} fill="#f9a8d4" stroke={zone === 'villi' ? '#9d174d' : '#ec4899'} strokeWidth={zone === 'villi' ? 2 : 1}>
                  <ellipse cx={x + 4} cy={150} rx={12} ry={18} />
                  <ellipse cx={x - 26} cy={168} rx={14} ry={10} />
                  <ellipse cx={x + 34} cy={168} rx={14} ry={10} />
                  <ellipse cx={x - 14} cy={192} rx={11} ry={8} />
                  <ellipse cx={x + 22} cy={192} rx={11} ry={8} />
                  <ellipse cx={x - 40} cy={140} rx={10} ry={7} />
                  <ellipse cx={x + 48} cy={140} rx={10} ry={7} />
                </g>
              ))}
            </g>
            {/* decidua + spiral arteries */}
            <g {...hit('decidua')}>
              <rect x={20} y={234} width={380} height={40} rx={6} fill="#fde68a" stroke={zone === 'decidua' ? '#b45309' : 'none'} strokeWidth={2} />
              {[90, 190, 290].map((x) => (
                <path key={x} d={`M${x} 274 C${x - 14} 262 ${x + 14} 252 ${x} 240 L${x} 228`} stroke="#b91c1c" strokeWidth={5} fill="none" strokeLinecap="round" />
              ))}
              <text x={30} y={292} fontSize={11} className="fill-current text-muted" fontFamily="Inter Variable, system-ui">basal plate / decidua · spiral arteries</text>
            </g>
            {/* cord */}
            <g {...hit('cord')}>
              <path d="M210 40 C206 26 220 16 212 2" stroke="#e0e7ff" strokeWidth={22} fill="none" />
              <path d="M210 40 C206 26 220 16 212 2" stroke={zone === 'cord' ? '#4338ca' : '#a5b4fc'} strokeWidth={22} fill="none" opacity={0.55} />
              <text x={228} y={16} fontSize={11} className="fill-current text-muted" fontFamily="Inter Variable, system-ui">umbilical cord</text>
            </g>
          </svg>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {(Object.keys(zones) as Zone[]).map((id) => (
              <button
                key={id}
                onClick={() => setZone(id)}
                className={cn('chip', zone === id && 'border-primary/50 bg-primary-soft text-primary')}
                aria-pressed={zone === id}
              >
                {zones[id].title}
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite" className="animate-fade-in" key={zone}>
          <p className="eyebrow">{z.title}</p>
          <p className="mt-1 text-[15px] font-semibold text-fg">{z.pattern}</p>
          <ul className="ml-4 mt-2 list-disc space-y-1.5 text-[13px] leading-relaxed text-muted marker:text-subtle">
            {z.lesions.map((l) => (
              <li key={l}>
                <Inline text={l} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      {caption && (
        <p className="border-t border-border px-4 py-2.5 text-xs leading-relaxed text-subtle">
          <Inline text={caption} />
        </p>
      )}
    </figure>
  )
}

