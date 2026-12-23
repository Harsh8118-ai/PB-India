import type { BlogBlock, InlineNode } from '@/types/blog'

export const h2 = (id: string, text: string): BlogBlock => ({ type: 'h2', id, text })
export const h3 = (text: string): BlogBlock => ({ type: 'h3', text })
export const p = (...content: InlineNode[]): BlogBlock => ({ type: 'p', content })
export const ul = (...items: InlineNode[][]): BlogBlock => ({ type: 'ul', items })
export const ol = (...items: InlineNode[][]): BlogBlock => ({ type: 'ol', items })
export const callout = (title: string, ...content: InlineNode[]): BlogBlock => ({ type: 'callout', title, content })
/** Inline internal link. */
export const a = (text: string, href: string): InlineNode => ({ text, href })
