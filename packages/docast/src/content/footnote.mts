/**
 * @file Content - footnote
 * @module docast/content/footnote
 */

import type { StringContentMap, Text } from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where footnote content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode FootnoteContentMap}.\
 * They will be added to this union automatically.
 */
type FootnoteContent = FootnoteContentMap[keyof FootnoteContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode FootnoteContent}
 * is expected.
 *
 * Footnote content represents the label identifying a markdown footnote
 * definition or reference.\
 * Its original spelling is retained rather than normalized.
 *
 * The enclosing square brackets and leading caret
 * are not considered to be content.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface FootnoteContentMap {
 *      custom: CustomNode
 *    }
 *  }
 *
 * @see {@linkcode StringContentMap}
 *
 * @extends {StringContentMap}
 */
interface FootnoteContentMap extends StringContentMap {
  text: Text
}

export type { FootnoteContent, FootnoteContentMap }
