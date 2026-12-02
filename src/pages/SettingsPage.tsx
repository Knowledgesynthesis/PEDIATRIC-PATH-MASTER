import { useEffect, useState } from 'react'
import { Monitor, Moon, Sun, Trash2 } from 'lucide-react'
import { useProgress, type ThemeChoice } from '../store/progress'
import { Button, PageHeader, Segmented } from '../components/ui/primitives'

export default function SettingsPage() {
  const theme = useProgress((s) => s.theme)
  const setTheme = useProgress((s) => s.setTheme)
  const reset = useProgress((s) => s.resetProgress)
  const completed = useProgress((s) => Object.keys(s.completed).length)
  const answered = useProgress((s) => Object.keys(s.quiz).length)
  const cards = useProgress((s) => Object.keys(s.cards).length)
  const [confirming, setConfirming] = useState(false)

  useEffect(() => {
    document.title = 'Settings · Pediatric Path Master'
  }, [])

  return (
    <div className="mx-auto max-w-2xl px-4 pt-8 sm:px-8 sm:pt-10">
      <PageHeader title="Settings" />
      <section className="rounded-2xl border border-border bg-surface p-5 shadow-card">
        <h2 className="font-semibold text-fg">Appearance</h2>
        <Segmented<ThemeChoice>
          className="mt-3"
          label="Theme"
          value={theme}
          onChange={setTheme}
          options={[
            { value: 'system', label: <span className="flex items-center gap-1.5"><Monitor className="h-4 w-4" aria-hidden /> System</span> },
            { value: 'light', label: <span className="flex items-center gap-1.5"><Sun className="h-4 w-4" aria-hidden /> Light</span> },
            { value: 'dark', label: <span className="flex items-center gap-1.5"><Moon className="h-4 w-4" aria-hidden /> Dark</span> },
          ]}
        />
      </section>

      <section className="mt-4 rounded-2xl border border-border bg-surface p-5 shadow-card">
        <h2 className="font-semibold text-fg">Your progress</h2>
        <p className="mt-1 text-sm leading-relaxed text-muted">
          Stored only in this browser — nothing is sent anywhere. {completed} modules completed, {answered} questions answered, {cards} flashcards in rotation.
        </p>
        {confirming ? (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-sm text-fg">Erase all progress on this device?</span>
            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                reset()
                setConfirming(false)
              }}
            >
              Erase
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setConfirming(false)}>
              Cancel
            </Button>
          </div>
        ) : (
          <Button variant="secondary" size="sm" className="mt-4" onClick={() => setConfirming(true)}>
            <Trash2 className="h-4 w-4" aria-hidden /> Reset progress
          </Button>
        )}
      </section>

      <section className="mt-4 rounded-2xl border border-border bg-surface p-5 shadow-card">
        <h2 className="font-semibold text-fg">About</h2>
        <div className="mt-2 space-y-2 text-sm leading-relaxed text-muted">
          <p>
            Pediatric Path Master is a structured course in pediatric and perinatal pathology for residents and fellows. Content follows the WHO
            Classification of Tumours (5th edition; 2026 6th-edition soft tissue/bone and digestive volumes where they change practice), consensus
            statements (Amsterdam placental workshop, INPC, INRG, CHIC) and the primary literature cited in each module.
          </p>
          <p>Figures are synthetic schematics drawn in code — no patient images or data are used. Works offline after the first visit.</p>
          <p className="text-xs text-subtle">Version 2.0 · content reviewed December 2026.</p>
        </div>
      </section>
    </div>
  )
}
