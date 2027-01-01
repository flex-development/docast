/**
 * @file Content - comment
 * @module docast/content/comment
 */

import type {
  CommentPadding,
  Summary,
  SummaryContentMap,
  Tag
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where comment content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode CommentContentMap}.\
 * They will be added to this union automatically.
 */
type CommentContent = CommentContentMap[keyof CommentContentMap]

/**
 * Union of registered docast nodes that can occur where freeform comment
 * content is expected.\
 * This content does not include a {@linkcode Summary}.
 *
 * To register custom nodes, augment {@linkcode CommentContentMap}.\
 * They will be added to this union automatically.
 */
type FreeformCommentContent = Exclude<CommentContent, Summary>

/**
 * Registry of docast nodes that can occur where {@linkcode CommentContent}
 * is expected.
 *
 * Comment content consists of the syntax and structural layout occurring
 * between the boundaries of a source language comment.\
 * It may include frontmatter, a summary, markdown content, and tags.
 *
 * Comment openers and closers are not considered to be content.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface CommentContentMap {
 *      custom: CustomNode
 *    }
 *  }
 *
 * @see {@linkcode SummaryContentMap}
 *
 * @extends {SummaryContentMap}
 */
interface CommentContentMap extends SummaryContentMap {
  commentPadding: CommentPadding
  summary: Summary
  tag: Tag
}

export type { CommentContent, CommentContentMap, FreeformCommentContent }
