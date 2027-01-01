/**
 * @file Content - phrasing
 * @module docast/content/phrasing
 */

import type {
  Autolink,
  BlockquotePrefix,
  Break,
  CommentLinePrefix,
  Emphasis,
  FootnoteReference,
  Html,
  Image,
  ImageReference,
  InlineCode,
  InlineTag,
  LinePrefix,
  LineSuffix,
  Link,
  LinkReference,
  ListItemIndent,
  StringContentMap,
  Strong,
  Text,
  Whitespace
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where phrasing content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode PhrasingContentMap}.\
 * They will be added to this union automatically.
 */
type PhrasingContent = PhrasingContentMap[keyof PhrasingContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode PhrasingContent}
 * is expected.
 *
 * Phrasing content consists of inline markdown constructs,
 * such as text, emphasis, links, images, and code spans.\
 * It includes string content as well as whitespace and structural layout.
 *
 * Phrasing content may span multiple lines where permitted by the surrounding
 * construct.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface PhrasingContentMap {
 *      custom: CustomNode
 *    }
 *  }
 *
 * @see {@linkcode StringContentMap}
 *
 * @extends {StringContentMap}
 */
interface PhrasingContentMap extends StringContentMap {
  autolink: Autolink
  blockquotePrefix: BlockquotePrefix
  break: Break
  commentLinePrefix: CommentLinePrefix
  emphasis: Emphasis
  footnoteReference: FootnoteReference
  html: Html
  image: Image
  imageReference: ImageReference
  inlineCode: InlineCode
  inlineTag: InlineTag
  linePrefix: LinePrefix
  lineSuffix: LineSuffix
  link: Link
  linkReference: LinkReference
  listItemIndent: ListItemIndent
  strong: Strong
  text: Text
  whitespace: Whitespace
}

export type { PhrasingContent, PhrasingContentMap }
