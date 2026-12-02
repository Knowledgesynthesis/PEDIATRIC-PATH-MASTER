import { NavLink } from 'react-router-dom'
import { BookA, Check, FolderOpen, GalleryVerticalEnd, House, Library, ListChecks, Settings, Wrench } from 'lucide-react'
import { modules, tracks } from '../../content/registry'
import { useProgress } from '../../store/progress'
import { cn } from '../../lib/utils'
import { ProgressBar } from '../ui/primitives'

const linkBase = 'group flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[13.5px] transition-colors'
const linkState = ({ isActive }: { isActive: boolean }) =>
  cn(linkBase, isActive ? 'bg-primary-soft font-medium text-primary' : 'text-muted hover:bg-surface-2 hover:text-fg')

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const completed = useProgress((s) => s.completed)
  const done = modules.filter((m) => completed[m.id]).length

  return (
    <nav aria-label="Course" className="flex flex-col gap-5 px-3 pb-10 pt-4 text-sm">
      <div>
        <NavLink to="/" end className={linkState} onClick={onNavigate}>
          <House className="h-4 w-4 shrink-0" aria-hidden />
          Overview
        </NavLink>
        <div className="mt-3 px-2.5">
          <div className="mb-1.5 flex items-center justify-between text-[11px] text-subtle">
            <span>Course progress</span>
            <span className="tabular">
              {done}/{modules.length}
            </span>
          </div>
          <ProgressBar value={(done / modules.length) * 100} label="Modules completed" className="h-1.5" />
        </div>
      </div>

      {tracks.map((track) => (
        <div key={track.id}>
          <p className="eyebrow mb-1.5 px-2.5 text-[10.5px]">{track.title}</p>
          <ul className="space-y-0.5">
            {modules
              .filter((m) => m.track === track.id)
              .map((m) => {
                const Icon = m.icon
                return (
                  <li key={m.id}>
                    <NavLink to={`/${m.id}`} className={linkState} onClick={onNavigate}>
                      <Icon className="h-4 w-4 shrink-0 opacity-80" aria-hidden />
                      <span className="flex-1 truncate">{m.short}</span>
                      {completed[m.id] && (
                        <Check className="h-3.5 w-3.5 shrink-0 text-success" aria-label="completed" />
                      )}
                    </NavLink>
                  </li>
                )
              })}
          </ul>
        </div>
      ))}

      <div>
        <p className="eyebrow mb-1.5 px-2.5 text-[10.5px]">Practice</p>
        <ul className="space-y-0.5">
          <li>
            <NavLink to="/tools" className={linkState} onClick={onNavigate}>
              <Wrench className="h-4 w-4 shrink-0 opacity-80" aria-hidden /> Interactive tools
            </NavLink>
          </li>
          <li>
            <NavLink to="/quiz" className={linkState} onClick={onNavigate}>
              <ListChecks className="h-4 w-4 shrink-0 opacity-80" aria-hidden /> Question bank
            </NavLink>
          </li>
          <li>
            <NavLink to="/cases" className={linkState} onClick={onNavigate}>
              <FolderOpen className="h-4 w-4 shrink-0 opacity-80" aria-hidden /> Case unknowns
            </NavLink>
          </li>
          <li>
            <NavLink to="/flashcards" className={linkState} onClick={onNavigate}>
              <GalleryVerticalEnd className="h-4 w-4 shrink-0 opacity-80" aria-hidden /> Flashcards
            </NavLink>
          </li>
        </ul>
      </div>

      <div>
        <p className="eyebrow mb-1.5 px-2.5 text-[10.5px]">Reference</p>
        <ul className="space-y-0.5">
          <li>
            <NavLink to="/glossary" className={linkState} onClick={onNavigate}>
              <BookA className="h-4 w-4 shrink-0 opacity-80" aria-hidden /> Glossary
            </NavLink>
          </li>
          <li>
            <NavLink to="/references" className={linkState} onClick={onNavigate}>
              <Library className="h-4 w-4 shrink-0 opacity-80" aria-hidden /> References
            </NavLink>
          </li>
          <li>
            <NavLink to="/settings" className={linkState} onClick={onNavigate}>
              <Settings className="h-4 w-4 shrink-0 opacity-80" aria-hidden /> Settings
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  )
}
