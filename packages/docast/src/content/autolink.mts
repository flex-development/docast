/**
 * @file Content - autolink
 * @module docast/content/autolink
 */

import type { Text } from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where autolink content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode AutolinkContentMap}.\
 * They will be added to this union automatically.
 */
type AutolinkContent = AutolinkContentMap[keyof AutolinkContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode AutolinkContent}
 * is expected.
 *
 * Autolink content represents the URI or email address of an autolink.\
 * By default, autolink content is represented by a {@linkcode Text} node.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface AutolinkContentMap {
 *      custom: CustomNode
 *    }
 *  }
 */
interface AutolinkContentMap {
  text: Text
}

export type { AutolinkContent, AutolinkContentMap }
