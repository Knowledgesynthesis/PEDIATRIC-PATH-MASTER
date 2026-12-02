import { lazy, type ComponentType } from 'react'

const RELOAD_FLAG = 'ppm-chunk-reload'

/**
 * React.lazy wrapper: if a code-split chunk fails to load (typically an old tab
 * after a new deploy removed the file), reload the page once to pick up the
 * new build instead of showing a broken screen.
 */
export function lazyWithReload<T extends ComponentType<any>>(factory: () => Promise<{ default: T }>) {
  return lazy(async () => {
    try {
      const mod = await factory()
      try {
        sessionStorage.removeItem(RELOAD_FLAG)
      } catch {
        /* ignore */
      }
      return mod
    } catch (error) {
      let alreadyReloaded = false
      try {
        alreadyReloaded = sessionStorage.getItem(RELOAD_FLAG) === '1'
        if (!alreadyReloaded) sessionStorage.setItem(RELOAD_FLAG, '1')
      } catch {
        alreadyReloaded = true
      }
      if (!alreadyReloaded) window.location.reload()
      throw error
    }
  })
}
