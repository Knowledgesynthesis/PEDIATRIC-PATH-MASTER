import type { ComponentType, LazyExoticComponent } from 'react'
import type { FigureId } from '../../content/types'
import { lazyWithReload } from '../../lib/lazy'

type FigureComponent = LazyExoticComponent<ComponentType<{ caption?: string }>>

const figures: Record<FigureId, FigureComponent> = {
  rosettes: lazyWithReload(() => import('./Rosettes')),
  'wilms-triphasic': lazyWithReload(() => import('./WilmsTriphasic')),
  'rms-patterns': lazyWithReload(() => import('./RmsPatterns')),
  'schiller-duval': lazyWithReload(() => import('./SchillerDuval')),
  'nephrogenic-rests': lazyWithReload(() => import('./NephrogenicRests')),
  'hepatoblastoma-patterns': lazyWithReload(() => import('./HepatoblastomaPatterns')),
  'hyaline-membranes': lazyWithReload(() => import('./HyalineMembranes')),
  'placenta-map': lazyWithReload(() => import('./PlacentaMap')),
  'nb-spectrum': lazyWithReload(() => import('./NbSpectrum')),
  'growth-plate': lazyWithReload(() => import('./GrowthPlate')),
}

export function FigureSlot({ id, caption }: { id: FigureId; caption?: string }) {
  const Figure = figures[id]
  return <Figure caption={caption} />
}
