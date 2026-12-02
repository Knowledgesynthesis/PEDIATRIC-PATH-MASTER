import { Link } from 'react-router-dom'
import { modules } from '../content/registry'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 pt-16 text-center sm:px-8">
      <p className="text-6xl font-bold text-primary/30">404</p>
      <h1 className="mt-2 text-2xl font-bold text-fg">Page not found</h1>
      <p className="mt-2 text-muted">That address does not exist. Try search (⌘K) or one of these:</p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Link to="/" className="chip hover:text-primary">
          Overview
        </Link>
        {modules.slice(0, 6).map((m) => (
          <Link key={m.id} to={`/${m.id}`} className="chip hover:text-primary">
            {m.short}
          </Link>
        ))}
      </div>
    </div>
  )
}
