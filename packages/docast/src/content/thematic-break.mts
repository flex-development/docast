/**
 * @file Content - thematicBreak
 * @module docast/content/thematicBreak
 */

import type {
  ThematicBreakSequence,
  Whitespace
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where thematic break content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode ThematicBreakContentMap}.\
 * They will be added to this union automatically.
 */
type ThematicBreakContent =
  ThematicBreakContentMap[keyof ThematicBreakContentMap]

/**
 * Registry of docast nodes that can occur
 * where {@linkcode ThematicBreakContent} is expected.
 *
 * Thematic break content consists of sequences of matching
 * thematic break markers and their separating or trailing whitespace.\
 * Marker sequences contain asterisks, hyphens, or underscores.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface ThematicBreakContentMap {
 *      custom: CustomNode
 *    }
 *  }
 */
interface ThematicBreakContentMap {
  thematicBreakSequence: ThematicBreakSequence
  whitespace: Whitespace
}

export type { ThematicBreakContent, ThematicBreakContentMap }
