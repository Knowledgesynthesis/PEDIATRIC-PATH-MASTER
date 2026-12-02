import { useState } from 'react'
import { Thermometer } from 'lucide-react'
import { cn, seeded } from '../../lib/utils'
import { Segmented } from '../ui/primitives'
import { ToolFrame } from './ToolFrame'

type MStage = 0 | 1 | 2 | 3
type FStage = 0 | 1 | 2 | 3

const maternal: Record<MStage, { name: string; where: string }> = {
  0: { name: 'None', where: 'No neutrophils in membranes or chorionic plate.' },
  1: { name: 'Stage 1 — acute subchorionitis / chorionitis', where: 'Neutrophils in subchorionic fibrin and/or the membrane chorion/decidua.' },
  2: { name: 'Stage 2 — acute chorioamnionitis', where: 'Neutrophils reach the chorionic connective tissue and/or the amnion.' },
  3: { name: 'Stage 3 — necrotizing chorioamnionitis', where: 'Neutrophil karyorrhexis, amnion epithelial necrosis and/or hypereosinophilic amniotic basement membrane.' },
}

const fetal: Record<FStage, { name: string; where: string }> = {
  0: { name: 'None', where: 'No fetal vascular inflammation.' },
  1: { name: 'Stage 1 — chorionic vasculitis or umbilical phlebitis', where: 'Neutrophils in the wall of a chorionic plate vessel or the umbilical vein.' },
  2: { name: 'Stage 2 — umbilical arteritis', where: 'Neutrophils in one or both umbilical arteries (± phlebitis).' },
  3: { name: 'Stage 3 — necrotizing funisitis', where: 'Concentric band of necrotic neutrophilic debris around cord vessels (perivascular arcs/rings).' },
}

function Neutrophils({ x, y, w, h, n, seed, debris = false }: { x: number; y: number; w: number; h: number; n: number; seed: number; debris?: boolean }) {
  const rng = seeded(seed)
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const cx = x + rng() * w
        const cy = y + rng() * h
        return debris ? (
          <circle key={i} cx={cx} cy={cy} r={1.1} fill="#3b2d7a" opacity={0.8} />
        ) : (
          <g key={i}>
            <circle cx={cx} cy={cy} r={2.3} fill="#6d5bb8" opacity={0.9} />
            <circle cx={cx + 1.2} cy={cy - 0.6} r={1} fill="#3b2d7a" />
          </g>
        )
      })}
    </g>
  )
}

export default function ChorioStager() {
  const [m, setM] = useState<MStage>(2)
  const [mSevere, setMSevere] = useState(false)
  const [f, setF] = useState<FStage>(1)
  const [fSevere, setFSevere] = useState(false)

  const summary = [
    m === 0 ? 'No maternal inflammatory response.' : `Maternal inflammatory response: stage ${m}, grade ${mSevere ? 2 : 1}.`,
    f === 0 ? 'No fetal inflammatory response.' : `Fetal inflammatory response: stage ${f}, grade ${fSevere ? 2 : 1}.`,
  ]

  const meaning =
    m === 0 && f > 0
      ? 'A fetal response without a maternal response is unusual for ascending infection — re-examine the membranes and consider other causes.'
      : f >= 2
        ? 'Umbilical arteritis or necrotizing funisitis marks a fetal inflammatory response syndrome — associated with early-onset sepsis, white-matter injury and adverse neonatal outcome.'
        : m >= 1
          ? 'Ascending intra-amniotic infection/inflammation. Severity of the fetal response, not the maternal one, tracks most closely with neonatal morbidity.'
          : 'No acute inflammatory lesions. Sample membranes (roll) and two cord levels before calling it negative.'

  return (
    <ToolFrame title="Acute chorioamnionitis stager" subtitle="Amsterdam/Redline staging of the maternal and fetal inflammatory responses. Pick where the neutrophils are; the diagram and report line update." icon={Thermometer}>
      <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-4">
          <div>
            <p className="eyebrow mb-2">Maternal side (membranes, chorionic plate)</p>
            <Segmented label="Maternal stage" value={String(m) as '0'} onChange={(v) => setM(Number(v) as MStage)} options={[0, 1, 2, 3].map((s) => ({ value: String(s) as '0', label: s === 0 ? 'None' : `Stage ${s}` }))} />
            <p className="mt-1.5 text-[13px] text-muted">{maternal[m].where}</p>
            {m > 0 && (
              <label className="mt-2 flex items-center gap-2 text-[13px] text-fg">
                <input type="checkbox" checked={mSevere} onChange={(e) => setMSevere(e.target.checked)} className="h-4 w-4 accent-[rgb(var(--primary-solid))]" />
                Severe (grade 2): confluent neutrophils or subchorionic microabscesses
              </label>
            )}
          </div>
          <div>
            <p className="eyebrow mb-2">Fetal side (chorionic vessels, umbilical cord)</p>
            <Segmented label="Fetal stage" value={String(f) as '0'} onChange={(v) => setF(Number(v) as FStage)} options={[0, 1, 2, 3].map((s) => ({ value: String(s) as '0', label: s === 0 ? 'None' : `Stage ${s}` }))} />
            <p className="mt-1.5 text-[13px] text-muted">{fetal[f].where}</p>
            {f > 0 && (
              <label className="mt-2 flex items-center gap-2 text-[13px] text-fg">
                <input type="checkbox" checked={fSevere} onChange={(e) => setFSevere(e.target.checked)} className="h-4 w-4 accent-[rgb(var(--primary-solid))]" />
                Severe (grade 2): near-confluent intramural neutrophils with smooth muscle damage
              </label>
            )}
          </div>
          <div className="rounded-xl border border-border bg-surface-2/60 p-3 font-mono text-[12.5px] leading-relaxed text-fg" aria-live="polite">
            {summary.map((s) => (
              <p key={s}>{s}</p>
            ))}
          </div>
          <p className="text-[13px] leading-relaxed text-muted">{meaning}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <figure className="overflow-hidden rounded-xl border border-border">
            <svg viewBox="0 0 300 150" className="w-full" role="img" aria-label={`Membrane roll diagram, maternal ${maternal[m].name}`}>
              <rect width={300} height={150} fill="#fbeef4" />
              {/* amnion epithelium */}
              <rect x={0} y={8} width={300} height={10} fill={m === 3 ? '#f6d6e3' : '#e9b9cf'} />
              {m < 3 && Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={5 + i * 10} cy={13} rx={3} ry={2} fill="#5b4aa8" />)}
              {m === 3 && <rect x={0} y={18} width={300} height={3} fill="#e0408e" />}
              <rect x={0} y={21} width={300} height={36} fill="#f3d3e2" />
              <rect x={0} y={57} width={300} height={36} fill="#ecc1d6" />
              <rect x={0} y={93} width={300} height={50} fill="#f0cfa8" />
              <text x={6} y={40} fontSize={10} fill="#9c5277" fontFamily="Inter Variable, system-ui">amnion</text>
              <text x={6} y={78} fontSize={10} fill="#9c5277" fontFamily="Inter Variable, system-ui">chorion</text>
              <text x={6} y={125} fontSize={10} fill="#8a5a1f" fontFamily="Inter Variable, system-ui">decidua</text>
              {m >= 1 && <Neutrophils x={60} y={60} w={230} h={30} n={mSevere ? 70 : 22} seed={3} />}
              {m >= 2 && <Neutrophils x={60} y={22} w={230} h={34} n={mSevere ? 60 : 20} seed={5} />}
              {m === 3 && <Neutrophils x={60} y={20} w={230} h={30} n={80} seed={7} debris />}
              <Neutrophils x={60} y={96} w={230} h={44} n={14} seed={9} />
            </svg>
            <figcaption className="border-t border-border px-3 py-1.5 text-[11px] text-subtle">Membranes: neutrophils migrate from decidua toward the amniotic cavity.</figcaption>
          </figure>
          <figure className="overflow-hidden rounded-xl border border-border">
            <svg viewBox="0 0 300 150" className="w-full" role="img" aria-label={`Umbilical cord diagram, fetal ${fetal[f].name}`}>
              <rect width={300} height={150} fill="#f6f1f8" />
              <ellipse cx={150} cy={75} rx={135} ry={66} fill="#ece6f3" stroke="#d8cbe6" />
              {/* vein */}
              <circle cx={110} cy={75} r={26} fill="#f2c7d9" />
              <circle cx={110} cy={75} r={14} fill="#fff" />
              {/* arteries */}
              <circle cx={190} cy={52} r={18} fill="#e9b3cc" />
              <circle cx={190} cy={52} r={6} fill="#fff" />
              <circle cx={190} cy={100} r={18} fill="#e9b3cc" />
              <circle cx={190} cy={100} r={6} fill="#fff" />
              <text x={110} y={120} fontSize={10} textAnchor="middle" fill="#7a5c99" fontFamily="Inter Variable, system-ui">vein</text>
              <text x={236} y={80} fontSize={10} textAnchor="middle" fill="#7a5c99" fontFamily="Inter Variable, system-ui">arteries</text>
              {f >= 1 && <Neutrophils x={90} y={55} w={40} h={40} n={fSevere ? 40 : 16} seed={11} />}
              {f >= 2 && (
                <>
                  <Neutrophils x={175} y={37} w={30} h={30} n={fSevere ? 30 : 12} seed={13} />
                  <Neutrophils x={175} y={85} w={30} h={30} n={fSevere ? 30 : 12} seed={15} />
                </>
              )}
              {f === 3 && (
                <>
                  <circle cx={110} cy={75} r={38} fill="none" stroke="#7f6bc0" strokeWidth={5} strokeDasharray="3 3" opacity={0.7} />
                  <circle cx={190} cy={52} r={27} fill="none" stroke="#7f6bc0" strokeWidth={4} strokeDasharray="3 3" opacity={0.7} />
                  <circle cx={190} cy={100} r={27} fill="none" stroke="#7f6bc0" strokeWidth={4} strokeDasharray="3 3" opacity={0.7} />
                </>
              )}
            </svg>
            <figcaption className={cn('border-t border-border px-3 py-1.5 text-[11px] text-subtle')}>Cord: fetal neutrophils leave vessel lumens toward Wharton jelly (vein first, then arteries).</figcaption>
          </figure>
        </div>
      </div>
    </ToolFrame>
  )
}
