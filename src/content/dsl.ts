/**
 * Tiny authoring DSL so module files read like structured notes.
 * Inline markup supported in every string: **bold**, *italic*,
 * [label](/route#anchor), [label](https://…) and citations [@refKey] / [@a;b].
 */
import type { Block, Entity, FigureId, Section, ToolId, Tone } from './types'

export const p = (text: string): Block => ({ kind: 'p', text })
export const ul = (...items: string[]): Block => ({ kind: 'list', items })
export const ol = (...items: string[]): Block => ({ kind: 'list', items, ordered: true })
export const table = (head: string[], rows: string[][], caption?: string): Block => ({
  kind: 'table',
  head,
  rows,
  caption,
})

const callout =
  (tone: Tone) =>
  (body: string | string[], title?: string): Block => ({ kind: 'callout', tone, body, title })

export const pearl = callout('pearl')
export const pitfall = callout('pitfall')
export const keyPoint = callout('key')
export const update = callout('update')
export const danger = callout('danger')

export const compare = (
  ...columns: { title: string; tone?: 'good' | 'bad' | 'neutral' | 'primary' | 'accent'; points: string[] }[]
): Block => ({ kind: 'compare', columns })

export const flow = (steps: string[], title?: string): Block => ({ kind: 'flow', steps, title })
export const entity = (e: Entity): Block => ({ kind: 'entity', entity: e })
export const figure = (id: FigureId, caption?: string): Block => ({ kind: 'figure', id, caption })
export const tool = (id: ToolId): Block => ({ kind: 'tool', id })
export const defs = (...items: [string, string][]): Block => ({ kind: 'defs', items })

export const section = (id: string, title: string, blocks: Block[], keywords?: string[]): Section => ({
  id,
  title,
  blocks,
  keywords,
})
