import { useState } from 'react'
import { cn } from '../../lib/utils'
import { Inline } from '../content/Inline'

type Which = 'plnr' | 'ilnr'

const facts: Record<Which, { title: string; rows: [string, string][] }> = {
  plnr: {
    title: 'Perilobar nephrogenic rest (PLNR)',
    rows: [
      ['Where', 'Periphery of the renal lobe: subcapsular cortex and the margins of the columns of Bertin.'],
      ['Edges', '**Sharply demarcated**, lens- or wedge-shaped; often multiple.'],
      ['Composition', 'Blastema and primitive tubules; little stroma.'],
      ['Associations', 'Overgrowth: **Beckwith–Wiedemann (11p15)**, isolated hemihypertrophy, Perlman (DIS3L2), trisomy 18.'],
      ['Wilms link', 'The commoner rest (~1% of infant autopsies). Associated Wilms tumors present later than ILNR-associated ones.'],
    ],
  },
  ilnr: {
    title: 'Intralobar nephrogenic rest (ILNR)',
    rows: [
      ['Where', 'Anywhere in the lobe: deep cortex, medulla, renal sinus, pelvicalyceal wall.'],
      ['Edges', '**Irregular**, intermingles with native nephrons; usually single.'],
      ['Composition', 'Stroma-rich, with blastema and tubules.'],
      ['Associations', '**WT1-related**: WAGR (11p13 deletion), Denys–Drash, Frasier, sporadic aniridia.'],
      ['Wilms link', 'Rarer but more strongly linked to Wilms; tumors arise at a younger age and are often stroma-predominant (WT1 ± CTNNB1 mutant).'],
    ],
  },
}

/** A schematic renal lobe (pyramid + cortical cap) showing where each rest type sits. */
export default function NephrogenicRests({ caption }: { caption?: string }) {
  const [which, setWhich] = useState<Which>('plnr')
  const plnr = which === 'plnr'
  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2.5">
        <figcaption className="text-sm font-semibold text-fg">Where nephrogenic rests sit in the renal lobe</figcaption>
        <div className="flex gap-1 rounded-lg bg-surface-2 p-0.5 text-xs font-medium" role="tablist">
          {(['plnr', 'ilnr'] as const).map((k) => (
            <button
              key={k}
              role="tab"
              aria-selected={which === k}
              onClick={() => setWhich(k)}
              className={cn('rounded-md px-2.5 py-1', which === k ? 'bg-surface text-fg shadow-sm' : 'text-muted hover:text-fg')}
            >
              {k === 'plnr' ? 'Perilobar' : 'Intralobar'}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-4 p-4 md:grid-cols-[1fr_1.1fr]">
        <svg viewBox="0 0 320 300" className="mx-auto w-full max-w-sm" role="img" aria-label={`Diagram highlighting the location of ${facts[which].title}`}>
          <defs>
            <linearGradient id="nr-cortex" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f6c9d9" />
              <stop offset="1" stopColor="#eeb2c8" />
            </linearGradient>
            <linearGradient id="nr-medulla" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#d99ab7" />
              <stop offset="1" stopColor="#c47aa0" />
            </linearGradient>
          </defs>
          {/* capsule + cortex cap */}
          <path d="M20 120 Q160 -10 300 120 L300 150 Q160 40 20 150 Z" fill="#f9e6ee" stroke="#d6a0b9" strokeWidth={2} />
          <path d="M28 132 Q160 20 292 132 L270 250 L50 250 Z" fill="url(#nr-cortex)" />
          {/* medullary pyramid */}
          <path d="M70 150 Q160 90 250 150 L175 285 L145 285 Z" fill="url(#nr-medulla)" />
          {/* columns of Bertin */}
          <path d="M28 132 L50 250 L70 150 Z" fill="#f2bfd2" />
          <path d="M292 132 L270 250 L250 150 Z" fill="#f2bfd2" />
          {/* renal sinus fat */}
          <path d="M40 255 L280 255 L280 300 L40 300 Z" fill="#fbf1c6" />
          <text x={160} y={292} textAnchor="middle" fontSize={11} fill="#8a6d1f" fontFamily="Inter Variable, system-ui">renal sinus</text>
          <text x={160} y={63} textAnchor="middle" fontSize={11} fill="#9c5277" fontFamily="Inter Variable, system-ui">cortex</text>
          <text x={160} y={205} textAnchor="middle" fontSize={11} fill="#fff" fontFamily="Inter Variable, system-ui">medulla</text>

          {/* PLNRs: sharp, peripheral */}
          <g opacity={plnr ? 1 : 0.18} style={{ transition: 'opacity 200ms' }}>
            <ellipse cx={95} cy={92} rx={18} ry={7} fill="#5b4aa8" transform="rotate(-24 95 92)" />
            <ellipse cx={212} cy={84} rx={20} ry={7} fill="#5b4aa8" transform="rotate(20 212 84)" />
            <ellipse cx={48} cy={190} rx={6} ry={15} fill="#5b4aa8" />
            <ellipse cx={274} cy={196} rx={6} ry={14} fill="#5b4aa8" />
          </g>
          {/* ILNR: irregular, deep */}
          <g opacity={plnr ? 0.18 : 1} style={{ transition: 'opacity 200ms' }}>
            <path d="M140 170 C152 152 176 160 182 176 C190 196 170 214 160 230 C150 246 128 238 132 220 C136 204 126 190 140 170 Z" fill="#5b4aa8" opacity={0.9} />
            <path d="M206 262 C220 252 240 258 238 272 C236 286 214 290 204 282 C196 276 198 268 206 262 Z" fill="#5b4aa8" opacity={0.9} />
            {[...Array(9)].map((_, i) => (
              <circle key={i} cx={138 + (i % 3) * 16} cy={182 + Math.floor(i / 3) * 16} r={3.2} fill="#f9e6ee" />
            ))}
          </g>
        </svg>
        <div aria-live="polite">
          <p className="text-sm font-semibold text-fg">{facts[which].title}</p>
          <dl className="mt-2 divide-y divide-border rounded-xl border border-border">
            {facts[which].rows.map(([k, v]) => (
              <div key={k} className="grid gap-0.5 px-3 py-2 sm:grid-cols-[6.5rem_1fr] sm:gap-3">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-subtle">{k}</dt>
                <dd className="text-[13px] leading-relaxed text-muted">
                  <Inline text={v} />
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs leading-relaxed text-subtle">
            Rest fates: dormant → sclerosing/obsolescent (regress) or hyperplastic → neoplastic (Wilms). Diffuse rests = nephroblastomatosis.
          </p>
        </div>
      </div>
      {caption && <p className="border-t border-border px-4 py-2.5 text-xs leading-relaxed text-subtle">{caption}</p>}
    </figure>
  )
}
