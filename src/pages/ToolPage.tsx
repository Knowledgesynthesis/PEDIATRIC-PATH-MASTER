import { Suspense, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { toolList } from '../components/tools/meta'
import { ToolSlot } from '../components/tools/registry'
import { moduleById } from '../content/registry'
import { Spinner } from '../components/ui/primitives'
import NotFound from './NotFound'

export default function ToolPage() {
  const { toolId } = useParams()
  const tool = toolList.find((t) => t.id === toolId)
  useEffect(() => {
    if (tool) document.title = `${tool.title} · Pediatric Path Master`
  }, [tool])
  if (!tool) return <NotFound />
  const mod = moduleById[tool.module]
  return (
    <div className="mx-auto max-w-5xl px-4 pt-6 sm:px-8 sm:pt-8">
      <h1 className="sr-only">{tool.title}</h1>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm">
        <Link to="/tools" className="inline-flex items-center gap-1 text-muted hover:text-primary">
          <ArrowLeft className="h-4 w-4" aria-hidden /> All tools
        </Link>
        {mod && (
          <Link to={`/${mod.id}`} className="text-muted hover:text-primary">
            Learn the background in <span className="font-medium text-fg">{mod.title}</span> →
          </Link>
        )}
      </div>
      <Suspense fallback={<Spinner label="Loading tool" />}>
        <ToolSlot id={tool.id} />
      </Suspense>
    </div>
  )
}
