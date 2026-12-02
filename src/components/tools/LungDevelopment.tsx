import { useMemo, useState } from 'react'
import { Wind } from 'lucide-react'
import { cn, seeded } from '../../lib/utils'
import { HE, Nucleus, RBC, Slide, Stipple, ring, scatter } from '../figures/histo'
import { Inline } from '../content/Inline'
import { ToolFrame } from './ToolFrame'

type StageId = 'embryonic' | 'pseudoglandular' | 'canalicular' | 'saccular' | 'alveolar'

const stages: { id: StageId; name: string; from: number; to: number; events: string[]; disorders: string[] }[] = [
  {
    id: 'embryonic',
    name: 'Embryonic',
    from: 4,
    to: 7,
    events: ['Lung bud from the ventral foregut (~day 26–28); trachea separates from esophagus.', 'Main and lobar bronchi form; pulmonary arteries arise from the 6th arch.'],
    disorders: ['Esophageal atresia / tracheoesophageal fistula', 'Lung agenesis, tracheal stenosis', 'Bronchopulmonary sequestration (accessory bud)'],
  },
  {
    id: 'pseudoglandular',
    name: 'Pseudoglandular',
    from: 5,
    to: 17,
    events: ['Branching to the terminal bronchioles: all conducting airways exist by ~17 weeks.', 'Columnar epithelium in loose mesenchyme — the lung looks like a gland.', 'Pleuroperitoneal canals close (~8 weeks).'],
    disorders: ['Congenital diaphragmatic hernia → fewer airway generations', 'CPAM (most types)', 'Bronchial atresia'],
  },
  {
    id: 'canalicular',
    name: 'Canalicular',
    from: 16,
    to: 26,
    events: ['Respiratory bronchioles and acini form; epithelium flattens.', 'Capillaries invade and abut the epithelium; type I/II pneumocytes differentiate (~20–22 weeks).', 'Lamellar bodies appear; gas exchange becomes possible near the end of this stage.'],
    disorders: ['Pulmonary hypoplasia from oligohydramnios (renal agenesis, PPROM)', 'Alveolar capillary dysplasia with misalignment of pulmonary veins (FOXF1)', 'Limit of viability (~22–24 weeks)'],
  },
  {
    id: 'saccular',
    name: 'Saccular',
    from: 24,
    to: 38,
    events: ['Terminal saccules with thick septa carrying a double capillary network.', 'Surfactant production rises; mature profile usually by ~35 weeks.'],
    disorders: ['RDS (incidence rises the earlier the birth)', '“New” BPD: arrested alveolar and vascular development after very preterm birth'],
  },
  {
    id: 'alveolar',
    name: 'Alveolar',
    from: 36,
    to: 44,
    events: ['Secondary septation subdivides saccules into true alveoli.', 'Microvascular maturation: double → single capillary layer (first ~3 years).', 'Most alveoli form after birth; alveolarization continues through childhood.'],
    disorders: ['Alveolar simplification (BPD, trisomy 21, CHD)', 'Pulmonary interstitial glycogenosis (often with growth abnormality)'],
  },
]

function correlate(week: number): string {
  if (week < 22) return 'Pre-viable: airways are not yet vascularized enough to support gas exchange.'
  if (week < 26) return 'Periviable to extremely preterm: minimal surfactant, very high RDS and BPD risk; antenatal corticosteroids accelerate maturation.'
  if (week < 34) return 'Preterm: RDS is common and inversely related to gestational age.'
  if (week < 37) return 'Late preterm: surfactant largely mature, but transient tachypnea and RDS still occur, especially after cesarean birth without labor.'
  if (week <= 42) return 'Term: alveolarization is under way; most alveoli are still to come after birth.'
  return 'Postnatal: alveolar multiplication and microvascular maturation continue for years.'
}

function LungSchematic({ stage }: { stage: StageId }) {
  const rng = seeded(stage.length * 31)
  const W = 320
  const H = 220
  if (stage === 'embryonic') {
    return (
      <Slide width={W} height={H} label="Embryonic lung: foregut with lung buds in mesenchyme">
        <rect width={W} height={H} fill="#eadff0" />
        <Stipple area={{ x: 0, y: 0, w: W, h: H }} count={260} seed={1} color="#bba7d6" />
        <path d="M150 10 L150 90 M150 90 Q150 120 110 150 M150 90 Q150 120 200 150" stroke={HE.nucleus} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} />
        <path d="M150 10 L150 90 M150 90 Q150 120 110 150 M150 90 Q150 120 200 150" stroke={HE.lumen} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M180 10 L180 210" stroke={HE.nucleusPale} strokeWidth={12} strokeLinecap="round" opacity={0.6} />
        <text x={192} y={200} fontSize={11} fill="#5b4aa8" fontFamily="Inter Variable, system-ui">esophagus</text>
      </Slide>
    )
  }
  if (stage === 'pseudoglandular') {
    const glands = scatter(rng, 16, { x: 20, y: 20, w: W - 40, h: H - 40 }, 46)
    return (
      <Slide width={W} height={H} label="Pseudoglandular lung: tubular glands in loose mesenchyme">
        <rect width={W} height={H} fill="#e7dcef" />
        <Stipple area={{ x: 0, y: 0, w: W, h: H }} count={300} seed={2} color="#b7a3d4" />
        {glands.map((g, i) => (
          <g key={i}>
            <circle cx={g.x} cy={g.y} r={12} fill="#f3d9e8" />
            <circle cx={g.x} cy={g.y} r={4.5} fill={HE.lumen} />
            {ring(g.x, g.y, 8.5, 9).map((p, j) => (
              <Nucleus key={j} x={p.x} y={p.y} r={3.2} ry={1.8} rot={(p.angle * 180) / Math.PI} specks={false} />
            ))}
          </g>
        ))}
      </Slide>
    )
  }
  if (stage === 'canalicular') {
    const canals = scatter(rng, 9, { x: 25, y: 25, w: W - 50, h: H - 50 }, 64)
    const caps = scatter(rng, 90, { x: 0, y: 0, w: W, h: H }, 12)
    return (
      <Slide width={W} height={H} label="Canalicular lung: widening canals with capillaries approaching the epithelium">
        <rect width={W} height={H} fill="#ecd7e6" />
        {caps.map((c, i) => (
          <RBC key={i} x={c.x} y={c.y} r={2.2} />
        ))}
        {canals.map((g, i) => (
          <g key={i}>
            <ellipse cx={g.x} cy={g.y} rx={24} ry={16} fill={HE.lumen} stroke="#e7a9c6" strokeWidth={3} transform={`rotate(${rng() * 180} ${g.x} ${g.y})`} />
            {ring(g.x, g.y, 20, 10).map((p, j) => (
              <Nucleus key={j} x={p.x} y={p.y} r={2.6} ry={1.6} rot={(p.angle * 180) / Math.PI + 90} specks={false} />
            ))}
          </g>
        ))}
      </Slide>
    )
  }
  const alveolar = stage === 'alveolar'
  const sacs = scatter(rng, 7, { x: 35, y: 35, w: W - 70, h: H - 70 }, 78)
  return (
    <Slide width={W} height={H} label={alveolar ? 'Alveolar lung: saccules subdivided by secondary crests' : 'Saccular lung: thin-walled terminal saccules'}>
      <rect width={W} height={H} fill="#eebfd4" />
      {sacs.map((g, i) => (
        <g key={i}>
          <circle cx={g.x} cy={g.y} r={36} fill={HE.lumen} />
          {ring(g.x, g.y, 36, 12).map((p, j) => (
            <g key={j}>
              <RBC x={p.x} y={p.y} r={2} />
              {j % 3 === 0 && <Nucleus x={p.x + 3} y={p.y + 2} r={2.6} ry={1.6} rot={(p.angle * 180) / Math.PI + 90} specks={false} />}
            </g>
          ))}
          {alveolar &&
            ring(g.x, g.y, 36, 5).map((p, j) => (
              <line key={`s${j}`} x1={p.x} y1={p.y} x2={g.x + (p.x - g.x) * 0.45} y2={g.y + (p.y - g.y) * 0.45} stroke="#e48ab4" strokeWidth={3} strokeLinecap="round" />
            ))}
        </g>
      ))}
    </Slide>
  )
}

export default function LungDevelopment() {
  const [week, setWeek] = useState(24)
  const active = useMemo(() => stages.filter((s) => week >= s.from && week <= s.to), [week])
  const primary = active[active.length - 1] ?? stages[stages.length - 1]
  const label = week > 42 ? 'After birth' : `${week} weeks`

  return (
    <ToolFrame title="Lung development explorer" subtitle="Drag through gestation to see which stage is running, what the tissue looks like, and which disorders begin there." icon={Wind}>
      <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
        <div>
          <label htmlFor="ga" className="flex items-baseline justify-between">
            <span className="eyebrow">Gestational age</span>
            <span className="text-lg font-bold text-fg tabular">{label}</span>
          </label>
          <input id="ga" type="range" min={4} max={44} value={week} onChange={(e) => setWeek(Number(e.target.value))} className="mt-2 w-full accent-[rgb(var(--primary-solid))]" />
          <div className="relative mt-2 h-14">
            {stages.map((s, i) => {
              const left = ((s.from - 4) / 40) * 100
              const width = ((Math.min(s.to, 44) - s.from) / 40) * 100
              const on = active.includes(s)
              return (
                <div
                  key={s.id}
                  className={cn('absolute flex h-5 items-center overflow-hidden rounded-md px-1.5 text-[10.5px] font-medium transition-colors', on ? 'bg-primary-solid text-on-primary' : 'bg-surface-3 text-subtle')}
                  style={{ left: `${left}%`, width: `${width}%`, top: `${(i % 2) * 26}px` }}
                  title={`${s.name}: ${s.from}–${s.to === 44 ? 'childhood' : s.to} weeks`}
                >
                  <span className="truncate">{s.name}</span>
                </div>
              )
            })}
          </div>
          <div className="mt-3 overflow-hidden rounded-xl border border-border">
            <LungSchematic stage={primary.id} />
          </div>
        </div>
        <div className="space-y-3" aria-live="polite">
          <div>
            <p className="eyebrow">Active stage{active.length > 1 ? 's (overlap)' : ''}</p>
            <p className="text-lg font-semibold text-fg">{active.map((s) => s.name).join(' + ') || primary.name}</p>
          </div>
          <div className="rounded-xl border border-border p-3">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-subtle">What is happening</p>
            <ul className="ml-4 list-disc space-y-1 text-[13px] leading-relaxed text-muted">
              {primary.events.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-border p-3">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-subtle">Disorders rooted here</p>
            <ul className="ml-4 list-disc space-y-1 text-[13px] leading-relaxed text-muted">
              {primary.disorders.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <p className="rounded-xl border border-accent/25 bg-accent-soft/40 px-3 py-2 text-[13px] leading-relaxed text-fg/90">
            <Inline text={`**Clinical correlate:** ${correlate(week)}`} />
          </p>
        </div>
      </div>
    </ToolFrame>
  )
}
