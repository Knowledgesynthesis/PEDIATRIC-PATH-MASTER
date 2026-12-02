import type { ComponentType, LazyExoticComponent } from 'react'
import type { ToolId } from '../../content/types'
import { lazyWithReload } from '../../lib/lazy'

export const tools: Record<ToolId, LazyExoticComponent<ComponentType>> = {
  'srbct-solver': lazyWithReload(() => import('./SrbctSolver')),
  'inpc-classifier': lazyWithReload(() => import('./InpcClassifier')),
  'age-site': lazyWithReload(() => import('./AgeSiteNavigator')),
  'lung-development': lazyWithReload(() => import('./LungDevelopment')),
  'chorio-stager': lazyWithReload(() => import('./ChorioStager')),
  'maceration-timer': lazyWithReload(() => import('./MacerationTimer')),
  'hirschsprung-sim': lazyWithReload(() => import('./HirschsprungSim')),
}

export function ToolSlot({ id }: { id: ToolId }) {
  const Tool = tools[id]
  return <Tool />
}
