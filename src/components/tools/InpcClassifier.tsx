import { useState } from 'react'
import { Atom, CircleCheck, CircleX } from 'lucide-react'
import { cn } from '../../lib/utils'
import { Segmented } from '../ui/primitives'
import { NbDrawing, type NbStage } from '../figures/NbSpectrum'
import { classifyInpc, type Grade, type InpcCategory, type Mki } from './inpc'
import { ToolFrame } from './ToolFrame'

const categories: { value: InpcCategory; label: string; title: string }[] = [
  { value: 'nb', label: 'Neuroblastoma', title: 'Schwannian stroma-poor (<50% stroma)' },
  { value: 'gnb-intermixed', label: 'GNB, intermixed', title: 'Stroma-rich: >50% stroma, microscopic neuroblastic nests' },
  { value: 'gn', label: 'Ganglioneuroma', title: 'Stroma-dominant, maturing or mature' },
  { value: 'gnb-nodular', label: 'GNB, nodular', title: 'Composite: macroscopic neuroblastoma nodule(s)' },
]

const gradeText: Record<Grade, string> = {
  undifferentiated: 'No neuropil, no differentiating cells; identity rests on IHC/molecular studies.',
  poorly: 'Neuropil background (often with Homer Wright rosettes); ≤5% of cells are differentiating neuroblasts.',
  differentiating: '>5% differentiating neuroblasts: enlarged eccentric vesicular nucleus with nucleolus and eosinophilic/amphophilic cytoplasm ≥2× the nuclear diameter; usually abundant neuropil.',
}

const mkiText: Record<Mki, string> = {
  low: '< 100 per 5,000 cells (< 2%)',
  intermediate: '100–200 per 5,000 cells (2–4%)',
  high: '> 200 per 5,000 cells (> 4%)',
}

export default function InpcClassifier() {
  const [category, setCategory] = useState<InpcCategory>('nb')
  const [age, setAge] = useState(12)
  const [grade, setGrade] = useState<Grade>('poorly')
  const [mki, setMki] = useState<Mki>('low')
  const result = classifyInpc(category, age, grade, mki)
  const needsGrade = category === 'nb' || category === 'gnb-nodular'
  const stage: NbStage = category === 'gn' || category === 'gnb-intermixed' ? 'ganglioneuroma' : grade
  const favorable = result.histology === 'Favorable'

  const ageLabel = age < 24 ? `${age} months` : `${(age / 12).toFixed(age % 12 === 0 ? 0 : 1)} years`

  return (
    <ToolFrame title="INPC classifier" subtitle="International Neuroblastoma Pathology Classification: category, age, grade of differentiation and mitosis–karyorrhexis index (MKI)." icon={Atom}>
      <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-5">
          <div>
            <p className="eyebrow mb-2">1 · Category (by Schwannian stroma)</p>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {categories.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setCategory(c.value)}
                  aria-pressed={category === c.value}
                  className={cn('rounded-xl border px-3 py-2 text-left transition-colors', category === c.value ? 'border-primary bg-primary-soft/60' : 'border-border hover:border-border-strong')}
                >
                  <span className={cn('block text-sm font-medium', category === c.value ? 'text-primary' : 'text-fg')}>{c.label}</span>
                  <span className="block text-xs leading-snug text-subtle">{c.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="inpc-age" className="eyebrow mb-2 flex justify-between">
              <span>2 · Age at diagnosis</span>
              <span className="normal-case tracking-normal text-fg tabular">{ageLabel}</span>
            </label>
            <input
              id="inpc-age"
              type="range"
              min={0}
              max={120}
              step={1}
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="w-full accent-[rgb(var(--primary-solid))]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-subtle">
              <span>0</span>
              <span className={cn(age < 18 && 'font-semibold text-primary')}>&lt;18 mo</span>
              <span className={cn(age >= 18 && age < 60 && 'font-semibold text-primary')}>18 mo–5 y</span>
              <span className={cn(age >= 60 && 'font-semibold text-primary')}>≥5 y</span>
              <span>10 y</span>
            </div>
          </div>

          {needsGrade && (
            <>
              <div>
                <p className="eyebrow mb-2">3 · Grade of neuroblastic differentiation{category === 'gnb-nodular' ? ' (in the nodule)' : ''}</p>
                <Segmented
                  label="Grade of differentiation"
                  value={grade}
                  onChange={setGrade}
                  options={[
                    { value: 'undifferentiated', label: 'Undiff.' },
                    { value: 'poorly', label: 'Poorly diff.' },
                    { value: 'differentiating', label: 'Differentiating' },
                  ]}
                />
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{gradeText[grade]}</p>
              </div>
              <div>
                <p className="eyebrow mb-2">4 · Mitosis–karyorrhexis index</p>
                <Segmented
                  label="MKI"
                  value={mki}
                  onChange={setMki}
                  options={[
                    { value: 'low', label: 'Low' },
                    { value: 'intermediate', label: 'Intermediate' },
                    { value: 'high', label: 'High' },
                  ]}
                />
                <p className="mt-2 text-[13px] text-muted">{mkiText[mki]} — count mitotic plus karyorrhectic cells in random fields.</p>
              </div>
            </>
          )}
        </div>

        <div className="space-y-3">
          <div className="overflow-hidden rounded-xl border border-border">
            <NbDrawing stage={stage} />
          </div>
          <div className={cn('rounded-xl border p-4', favorable ? 'border-success/40 bg-success-soft/50' : 'border-danger/40 bg-danger-soft/50')} aria-live="polite">
            <p className={cn('flex items-center gap-2 text-lg font-bold', favorable ? 'text-success' : 'text-danger')}>
              {favorable ? <CircleCheck className="h-5 w-5" aria-hidden /> : <CircleX className="h-5 w-5" aria-hidden />}
              {result.histology} histology
            </p>
            <p className="mt-1 text-sm font-medium text-fg">{result.label}</p>
            <ul className="ml-4 mt-2 list-disc space-y-1 text-[13px] leading-relaxed text-muted">
              {result.reasons.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <p className="text-xs leading-relaxed text-subtle">
            INPC histology is one input to risk. COG and INRG risk also use INRGSS stage, MYCN, ploidy and segmental chromosome aberrations (1p, 11q, 17q and others).
          </p>
        </div>
      </div>
    </ToolFrame>
  )
}
