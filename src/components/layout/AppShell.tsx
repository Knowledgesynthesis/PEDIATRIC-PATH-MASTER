import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { GraduationCap, House, Menu, Monitor, Moon, Search, Sun, Wrench, X, BookOpen } from 'lucide-react'
import { useProgress, type ThemeChoice } from '../../store/progress'
import { cn } from '../../lib/utils'
import { SidebarNav } from './Sidebar'
import { SearchDialog } from './SearchDialog'
import { getSearchIndex } from '../../lib/search'

const nextTheme: Record<ThemeChoice, ThemeChoice> = { system: 'light', light: 'dark', dark: 'system' }
const themeIcon = { system: Monitor, light: Sun, dark: Moon }
const themeLabel = { system: 'System theme', light: 'Light theme', dark: 'Dark theme' }

export function AppShell({ children }: { children: ReactNode }) {
  const [drawer, setDrawer] = useState(false)
  const [search, setSearch] = useState(false)
  const location = useLocation()
  const theme = useProgress((s) => s.theme)
  const setTheme = useProgress((s) => s.setTheme)
  const ThemeIcon = themeIcon[theme]

  useEffect(() => setDrawer(false), [location.pathname])

  // Warm the search index while the browser is idle so ⌘K answers instantly.
  useEffect(() => {
    const warm = () => void getSearchIndex().catch(() => undefined)
    const w = window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(warm, { timeout: 4000 })
      return () => (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id)
    }
    const t = window.setTimeout(warm, 2500)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearch((open) => !open)
      } else if (event.key === '/' && !typing) {
        event.preventDefault()
        setSearch(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!drawer) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setDrawer(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [drawer])

  return (
    <div className="min-h-dvh bg-bg">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-lg focus:bg-surface focus:px-3 focus:py-2 focus:shadow-lift">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70">
        <div className="mx-auto flex h-14 max-w-[90rem] items-center gap-2 px-3 sm:px-5">
          <button
            className="rounded-lg p-2 text-muted hover:bg-surface-2 hover:text-fg lg:hidden"
            onClick={() => setDrawer(true)}
            aria-label="Open course menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link to="/" className="flex items-center gap-2.5 rounded-lg pr-2" aria-label="Pediatric Path Master home">
            <img src="/favicon.svg" alt="" className="h-7 w-7 rounded-lg" width={28} height={28} />
            <span className="text-[15px] font-semibold tracking-tight text-fg">
              Pediatric Path <span className="text-primary">Master</span>
            </span>
          </Link>
          <div className="flex-1" />
          <button
            onClick={() => setSearch(true)}
            className="hidden h-9 w-64 items-center gap-2 rounded-xl border border-border bg-surface px-3 text-sm text-subtle shadow-card transition-colors hover:border-border-strong hover:text-muted md:flex"
          >
            <Search className="h-4 w-4" aria-hidden />
            <span className="flex-1 text-left">Search the course…</span>
            <kbd className="kbd">⌘K</kbd>
          </button>
          <button onClick={() => setSearch(true)} className="rounded-lg p-2 text-muted hover:bg-surface-2 hover:text-fg md:hidden" aria-label="Search">
            <Search className="h-5 w-5" />
          </button>
          <button
            onClick={() => setTheme(nextTheme[theme])}
            className="rounded-lg p-2 text-muted hover:bg-surface-2 hover:text-fg"
            aria-label={`${themeLabel[theme]} (click to change)`}
            title={themeLabel[theme]}
          >
            <ThemeIcon className="h-5 w-5" />
          </button>
        </div>
      </header>

      <div className="mx-auto flex max-w-[90rem]">
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-64 shrink-0 overflow-y-auto border-r border-border lg:block">
          <SidebarNav />
        </aside>
        <main id="main" className="min-w-0 flex-1 pb-24 lg:pb-12">
          {children}
          <footer className="mx-auto mt-16 max-w-5xl px-4 text-center text-xs leading-relaxed text-subtle sm:px-8">
            <p>
              Pediatric Path Master · Content reviewed December 2026 against WHO 5th/6th-edition classifications and the{' '}
              <Link to="/references" className="underline decoration-dotted underline-offset-2 hover:text-primary">
                cited literature
              </Link>
              .
            </p>
            <p className="mt-1">For learning; confirm against current WHO, CAP and COG documents before clinical use.</p>
          </footer>
        </main>
      </div>

      {/* Mobile drawer */}
      <div className={cn('fixed inset-0 z-50 lg:hidden', drawer ? 'pointer-events-auto' : 'pointer-events-none')} aria-hidden={!drawer}>
        <div
          className={cn('absolute inset-0 bg-black/45 transition-opacity', drawer ? 'opacity-100' : 'opacity-0')}
          onClick={() => setDrawer(false)}
        />
        <div
          className={cn(
            'absolute inset-y-0 left-0 flex w-[85vw] max-w-xs flex-col border-r border-border bg-bg shadow-lift transition-transform duration-200',
            drawer ? 'translate-x-0' : '-translate-x-full',
          )}
          role="dialog"
          aria-modal="true"
          aria-label="Course menu"
        >
          <div className="flex h-14 items-center justify-between border-b border-border px-4">
            <span className="text-sm font-semibold text-fg">Course</span>
            <button onClick={() => setDrawer(false)} className="rounded-lg p-2 text-muted hover:bg-surface-2" aria-label="Close menu" tabIndex={drawer ? 0 : -1}>
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto">{drawer && <SidebarNav onNavigate={() => setDrawer(false)} />}</div>
        </div>
      </div>

      {/* Mobile tab bar */}
      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid h-16 max-w-md grid-cols-5">
          <TabLink to="/" label="Home" icon={House} end />
          <button onClick={() => setDrawer(true)} className="flex flex-col items-center justify-center gap-1 text-[11px] font-medium text-muted">
            <BookOpen className="h-5 w-5" aria-hidden />
            Learn
          </button>
          <TabLink to="/tools" label="Tools" icon={Wrench} />
          <TabLink to="/practice" label="Practice" icon={GraduationCap} />
          <button onClick={() => setSearch(true)} className="flex flex-col items-center justify-center gap-1 text-[11px] font-medium text-muted">
            <Search className="h-5 w-5" aria-hidden />
            Search
          </button>
        </div>
      </nav>

      {search && <SearchDialog onClose={() => setSearch(false)} />}
    </div>
  )
}

function TabLink({ to, label, icon: Icon, end }: { to: string; label: string; icon: typeof House; end?: boolean }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        cn('flex flex-col items-center justify-center gap-1 text-[11px] font-medium', isActive ? 'text-primary' : 'text-muted')
      }
    >
      <Icon className="h-5 w-5" aria-hidden />
      {label}
    </NavLink>
  )
}
