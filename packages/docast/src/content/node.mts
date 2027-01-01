/**
 * @file Content - node
 * @module docast/content/node
 */

import type {
  AttentionMarker,
  Autolink,
  Blockquote,
  BlockquotePrefix,
  Break,
  CharacterEscape,
  CharacterEscapeValue,
  CharacterReference,
  CharacterReferenceMarker,
  CharacterReferenceValue,
  Code,
  CodeFence,
  CodeFenceSequence,
  CodeInfo,
  CodeMeta,
  CodeSegment,
  CodeValue,
  Comment,
  CommentCloser,
  CommentLinePrefix,
  CommentMarker,
  CommentOpener,
  CommentPadding,
  Definition,
  DefinitionDestination,
  DefinitionLabel,
  DefinitionTitle,
  DefinitionTitleMarker,
  DestinationMarker,
  Emphasis,
  EscapeMarker,
  Footnote,
  FootnoteDefinition,
  FootnoteReference,
  Heading,
  HeadingLine,
  HeadingSequence,
  HexEscape,
  HexEscapeValue,
  Html,
  HtmlValue,
  Identifier,
  Image,
  ImageReference,
  InlineCode,
  InlineCodePadding,
  InlineCodeSequence,
  InlineCodeValue,
  InlineTag,
  Label,
  LinePrefix,
  LineSuffix,
  Link,
  LinkReference,
  List,
  ListItem,
  ListItemIndent,
  ListItemMarker,
  ListItemPrefix,
  Namepath,
  NamepathConnector,
  NulEscape,
  NulEscapeValue,
  Paragraph,
  Reference,
  Resource,
  ResourceDestination,
  ResourceTitle,
  ResourceTitleMarker,
  Root,
  Strong,
  StrongSequence,
  Summary,
  Tag,
  TagName,
  Text,
  ThematicBreak,
  ThematicBreakSequence,
  TypeExpressionMap,
  TypeExpressionValue,
  TypeMetadata,
  UnicodeEscape,
  UnicodeEscapeValue,
  Whitespace,
  Yaml,
  YamlValue
} from '@flex-development/docast'

/**
 * Union of registered docast nodes.
 *
 * To register custom nodes, augment {@linkcode NodeMap}.\
 * They will be added to this union automatically.
 */
type DocastNode = NodeMap[keyof NodeMap]

/**
 * Registry of all docast nodes.
 *
 * This interface can be augmented to register custom nodes.
 *
 * > 👉 **Note**: Registering a node does not establish where it may occur.\
 * > The appropriate content maps and parent interfaces determine the permitted
 * > location of a node.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface NodeMap {
 *      customNode: CustomNode
 *    }
 *  }
 *
 * @extends {TypeExpressionMap}
 */
interface NodeMap extends TypeExpressionMap {
  attentionMarker: AttentionMarker
  autolink: Autolink
  blockquote: Blockquote
  blockquotePrefix: BlockquotePrefix
  break: Break
  characterEscape: CharacterEscape
  characterEscapeValue: CharacterEscapeValue
  characterReference: CharacterReference
  characterReferenceMarker: CharacterReferenceMarker
  characterReferenceValue: CharacterReferenceValue
  code: Code
  codeFence: CodeFence
  codeFenceSequence: CodeFenceSequence
  codeInfo: CodeInfo
  codeMeta: CodeMeta
  codeSegment: CodeSegment
  codeValue: CodeValue
  comment: Comment
  commentCloser: CommentCloser
  commentLinePrefix: CommentLinePrefix
  commentMarker: CommentMarker
  commentOpener: CommentOpener
  commentPadding: CommentPadding
  definition: Definition
  definitionDestination: DefinitionDestination
  definitionLabel: DefinitionLabel
  definitionTitle: DefinitionTitle
  definitionTitleMarker: DefinitionTitleMarker
  destinationMarker: DestinationMarker
  emphasis: Emphasis
  escapeMarker: EscapeMarker
  footnote: Footnote
  footnoteDefinition: FootnoteDefinition
  footnoteReference: FootnoteReference
  heading: Heading
  headingLine: HeadingLine
  headingSequence: HeadingSequence
  hexEscape: HexEscape
  hexEscapeValue: HexEscapeValue
  html: Html
  htmlValue: HtmlValue
  identifier: Identifier
  image: Image
  imageReference: ImageReference
  inlineCode: InlineCode
  inlineCodePadding: InlineCodePadding
  inlineCodeSequence: InlineCodeSequence
  inlineCodeValue: InlineCodeValue
  inlineTag: InlineTag
  label: Label
  linePrefix: LinePrefix
  lineSuffix: LineSuffix
  link: Link
  linkReference: LinkReference
  list: List
  listItem: ListItem
  listItemIndent: ListItemIndent
  listItemMarker: ListItemMarker
  listItemPrefix: ListItemPrefix
  namepath: Namepath
  namepathConnector: NamepathConnector
  nulEscape: NulEscape
  nulEscapeValue: NulEscapeValue
  paragraph: Paragraph
  reference: Reference
  resource: Resource
  resourceDestination: ResourceDestination
  resourceTitle: ResourceTitle
  resourceTitleMarker: ResourceTitleMarker
  root: Root
  strong: Strong
  strongSequence: StrongSequence
  summary: Summary
  tag: Tag
  tagName: TagName
  text: Text
  thematicBreak: ThematicBreak
  thematicBreakSequence: ThematicBreakSequence
  typeExpressionValue: TypeExpressionValue
  typeMetadata: TypeMetadata
  unicodeEscape: UnicodeEscape
  unicodeEscapeValue: UnicodeEscapeValue
  whitespace: Whitespace
  yaml: Yaml
  yamlValue: YamlValue
}

export type { DocastNode, NodeMap }
