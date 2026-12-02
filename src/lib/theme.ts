import { useEffect, useState } from 'react'
import { useProgress } from '../store/progress'

function prefersDark() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches
}

/** Keeps the <html> class in sync with the chosen theme and the OS preference. */
export function useApplyTheme() {
  const theme = useProgress((s) => s.theme)
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && media.matches)
      document.documentElement.classList.toggle('dark', dark)
      document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
        meta.setAttribute('content', dark ? '#080b13' : '#f6f8fb')
      })
    }
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [theme])
}

export function useIsDark() {
  const theme = useProgress((s) => s.theme)
  const [dark, setDark] = useState(() => theme === 'dark' || (theme === 'system' && prefersDark()))
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const update = () => setDark(theme === 'dark' || (theme === 'system' && media.matches))
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [theme])
  return dark
}
