/**
 * @file Content - content
 * @module docast/content/content
 */

import type {
  AutolinkContent,
  BlockContent,
  BlockquoteContent,
  CodeContent,
  CodeFenceContent,
  CodeInfoContent,
  CodeMetaContent,
  CommentContent,
  DefinitionContent,
  DefinitionDestinationContent,
  DefinitionLabelContent,
  DefinitionTitleContent,
  FootnoteContent,
  FootnoteDefinitionContent,
  FrontmatterContent,
  HeadingContent,
  HeadingLineContent,
  HtmlContent,
  InlineCodeContent,
  InlineTagContent,
  LabelContent,
  ListContent,
  ListItemContent,
  PhrasingContent,
  ReferenceContent,
  ResourceContent,
  ResourceDestinationContent,
  ResourceTitleContent,
  RootContent,
  StringContent,
  SummaryContent,
  TagContent,
  ThematicBreakContent,
  TypeExpression,
  TypeMetadataContent,
  YamlContent
} from '@flex-development/docast'

/**
 * Union of registered content model nodes.
 *
 * Nodes are grouped by content type, if applicable.
 * Most nodes in `docast` fall into one or more categories of `Content`.
 *
 * Not all nodes belong to a content category.\
 * Some nodes occur exclusively in positions established by the interfaces
 * of their respective parents.
 *
 * @see {@linkcode AutolinkContent}
 * @see {@linkcode BlockContent}
 * @see {@linkcode BlockquoteContent}
 * @see {@linkcode CodeContent}
 * @see {@linkcode CodeFenceContent}
 * @see {@linkcode CodeInfoContent}
 * @see {@linkcode CodeMetaContent}
 * @see {@linkcode CommentContent}
 * @see {@linkcode DefinitionContent}
 * @see {@linkcode DefinitionDestinationContent}
 * @see {@linkcode DefinitionLabelContent}
 * @see {@linkcode DefinitionTitleContent}
 * @see {@linkcode FootnoteContent}
 * @see {@linkcode FootnoteDefinitionContent}
 * @see {@linkcode FrontmatterContent}
 * @see {@linkcode HeadingContent}
 * @see {@linkcode HeadingLineContent}
 * @see {@linkcode HtmlContent}
 * @see {@linkcode InlineCodeContent}
 * @see {@linkcode InlineTagContent}
 * @see {@linkcode LabelContent}
 * @see {@linkcode ListContent}
 * @see {@linkcode ListItemContent}
 * @see {@linkcode PhrasingContent}
 * @see {@linkcode ReferenceContent}
 * @see {@linkcode ResourceContent}
 * @see {@linkcode ResourceDestinationContent}
 * @see {@linkcode ResourceTitleContent}
 * @see {@linkcode RootContent}
 * @see {@linkcode StringContent}
 * @see {@linkcode SummaryContent}
 * @see {@linkcode TagContent}
 * @see {@linkcode ThematicBreakContent}
 * @see {@linkcode TypeExpression}
 * @see {@linkcode TypeMetadataContent}
 * @see {@linkcode YamlContent}
 */
type Content =
  | AutolinkContent
  | BlockContent
  | BlockquoteContent
  | CodeContent
  | CodeFenceContent
  | CodeInfoContent
  | CodeMetaContent
  | CommentContent
  | DefinitionContent
  | DefinitionDestinationContent
  | DefinitionLabelContent
  | DefinitionTitleContent
  | FootnoteContent
  | FootnoteDefinitionContent
  | FrontmatterContent
  | HeadingContent
  | HeadingLineContent
  | HtmlContent
  | InlineCodeContent
  | InlineTagContent
  | LabelContent
  | ListContent
  | ListItemContent
  | PhrasingContent
  | ReferenceContent
  | ResourceContent
  | ResourceDestinationContent
  | ResourceTitleContent
  | RootContent
  | StringContent
  | SummaryContent
  | TagContent
  | ThematicBreakContent
  | TypeExpression
  | TypeMetadataContent
  | YamlContent

export type { Content as default }
