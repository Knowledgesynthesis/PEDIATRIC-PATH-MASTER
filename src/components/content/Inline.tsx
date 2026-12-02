import { createContext, useContext, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { references, refShort, refUrl } from '../../content/references'

/** Supplies citation numbering for the page currently being read. */
export const CiteContext = createContext<((key: string) => number | undefined) | null>(null)

const TOKEN = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|\[@[^\]]+\]|\[[^\]]+\]\([^)\s]+\))/g

export function Inline({ text }: { text: string }) {
  const numberOf = useContext(CiteContext)
  const parts = text.split(TOKEN)
  return <>{parts.map((part, index) => renderPart(part, index, numberOf))}</>
}

function renderPart(part: string, index: number, numberOf: ((key: string) => number | undefined) | null): ReactNode {
  if (!part) return null
  if (part.startsWith('**') && part.endsWith('**')) {
    return (
      <strong key={index} className="font-semibold text-fg">
        {part.slice(2, -2)}
      </strong>
    )
  }
  if (part.startsWith('[@')) {
    const keys = part
      .slice(2, -1)
      .split(/[;,]\s*@?/)
      .map((k) => k.trim())
      .filter(Boolean)
    return <Citation key={index} keys={keys} numberOf={numberOf} />
  }
  if (part.startsWith('[') && part.includes('](')) {
    const label = part.slice(1, part.indexOf(']('))
    const href = part.slice(part.indexOf('](') + 2, -1)
    if (href.startsWith('/')) {
      return (
        <Link key={index} to={href} className="link">
          {label}
        </Link>
      )
    }
    return (
      <a key={index} href={href} target="_blank" rel="noreferrer" className="link">
        {label}
      </a>
    )
  }
  if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) {
    return <em key={index}>{part.slice(1, -1)}</em>
  }
  return part
}

function Citation({ keys, numberOf }: { keys: string[]; numberOf: ((key: string) => number | undefined) | null }) {
  const known = keys.filter((key) => references[key])
  if (known.length === 0) return null
  if (numberOf) {
    return (
      <sup className="ml-0.5 whitespace-nowrap text-[0.7em] font-semibold">
        [
        {known.map((key, i) => (
          <span key={key}>
            {i > 0 && ','}
            <a href={`#ref-${key}`} className="text-primary hover:underline" title={refShort(references[key])}>
              {numberOf(key) ?? '•'}
            </a>
          </span>
        ))}
        ]
      </sup>
    )
  }
  return (
    <span className="whitespace-nowrap text-[0.85em] text-subtle">
      {' ('}
      {known.map((key, i) => (
        <span key={key}>
          {i > 0 && '; '}
          <a href={refUrl(references[key])} target="_blank" rel="noreferrer" className="hover:text-primary hover:underline">
            {refShort(references[key])}
          </a>
        </span>
      ))}
      {')'}
    </span>
  )
}

/** Collect citation keys in reading order (used to number references on a page). */
export function collectCitations(texts: string[]): string[] {
  const order: string[] = []
  const pattern = /\[@([^\]]+)\]/g
  for (const text of texts) {
    for (const match of text.matchAll(pattern)) {
      for (const raw of match[1].split(/[;,]\s*@?/)) {
        const key = raw.trim()
        if (key && references[key] && !order.includes(key)) order.push(key)
      }
    }
  }
  return order
}
