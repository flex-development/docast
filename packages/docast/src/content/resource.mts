/**
 * @file Content - resource
 * @module docast/content/resource
 */

import type {
  BlockquotePrefix,
  Break,
  CommentLinePrefix,
  LinePrefix,
  LineSuffix,
  ListItemIndent,
  ResourceDestination,
  ResourceTitle,
  Whitespace
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where resource content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode ResourceContentMap}.\
 * They will be added to this union automatically.
 */
type ResourceContent = ResourceContentMap[keyof ResourceContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode ResourceContent}
 * is expected.
 *
 * Resource content represents the destination, optional title,
 * and layout of an explicit markdown link or image resource.\
 * A resource may contain no content.
 *
 * The enclosing parentheses are not considered to be content.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface ResourceContentMap {
 *      custom: CustomNode
 *    }
 *  }
 */
interface ResourceContentMap {
  blockquotePrefix: BlockquotePrefix
  break: Break
  commentLinePrefix: CommentLinePrefix
  linePrefix: LinePrefix
  lineSuffix: LineSuffix
  listItemIndent: ListItemIndent
  resourceDestination: ResourceDestination
  resourceTitle: ResourceTitle
  whitespace: Whitespace
}

export type { ResourceContent, ResourceContentMap }
