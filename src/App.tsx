import { Suspense, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { Spinner } from './components/ui/primitives'
import { legacyRedirects } from './content/registry'
import { lazyWithReload } from './lib/lazy'
import { useApplyTheme } from './lib/theme'
import Home from './pages/Home'

const ModulePage = lazyWithReload(() => import('./pages/ModulePage'))
const ToolsPage = lazyWithReload(() => import('./pages/ToolsPage'))
const ToolPage = lazyWithReload(() => import('./pages/ToolPage'))
const PracticePage = lazyWithReload(() => import('./pages/PracticePage'))
const QuizPage = lazyWithReload(() => import('./pages/QuizPage'))
const CasesPage = lazyWithReload(() => import('./pages/CasesPage'))
const CasePage = lazyWithReload(() => import('./pages/CasePage'))
const FlashcardsPage = lazyWithReload(() => import('./pages/FlashcardsPage'))
const GlossaryPage = lazyWithReload(() => import('./pages/GlossaryPage'))
const ReferencesPage = lazyWithReload(() => import('./pages/ReferencesPage'))
const SettingsPage = lazyWithReload(() => import('./pages/SettingsPage'))
const NotFound = lazyWithReload(() => import('./pages/NotFound'))

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) return // module pages scroll to anchors once their content has loaded
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])
  return null
}

export default function App() {
  useApplyTheme()
  return (
    <AppShell>
      <ScrollManager />
      <Suspense fallback={<div className="px-6 py-10"><Spinner /></div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          {Object.entries(legacyRedirects).map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/tools/:toolId" element={<ToolPage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/cases" element={<CasesPage />} />
          <Route path="/cases/:caseId" element={<CasePage />} />
          <Route path="/flashcards" element={<FlashcardsPage />} />
          <Route path="/glossary" element={<GlossaryPage />} />
          <Route path="/references" element={<ReferencesPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/:moduleId" element={<ModulePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </AppShell>
  )
}
