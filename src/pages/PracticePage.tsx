import { Link } from 'react-router-dom'
import { FolderOpen, GalleryVerticalEnd, ListChecks, Wrench } from 'lucide-react'
import { PageHeader } from '../components/ui/primitives'

const items = [
  { to: '/quiz', icon: ListChecks, title: 'Question bank', text: 'Board-style MCQs by module or mixed; review your weak spots.' },
  { to: '/cases', icon: FolderOpen, title: 'Case unknowns', text: 'Reveal history, histology, stains and molecular results step by step, then commit to a diagnosis.' },
  { to: '/flashcards', icon: GalleryVerticalEnd, title: 'Flashcards', text: 'Spaced repetition for the facts you must not forget at sign-out.' },
  { to: '/tools', icon: Wrench, title: 'Interactive tools', text: 'SRBCT solver, INPC classifier, staging and biopsy simulators.' },
]

export default function PracticePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-8 sm:px-8 sm:pt-10">
      <PageHeader eyebrow="Practice" title="Test and retain" description="Retrieval practice beats rereading. Mix questions, cases and flashcards across modules." />
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <Link key={item.to} to={item.to} className="group rounded-2xl border border-border bg-surface p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40">
            <item.icon className="h-6 w-6 text-primary" aria-hidden />
            <p className="mt-3 text-lg font-semibold text-fg group-hover:text-primary">{item.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
