/**
 * @file Nodes - Tag
 * @module docast/nodes/Tag
 */

import type {
  Data,
  Namepath,
  Parent,
  TagName,
  TypeMetadata,
  UntypedTagContent,
  Whitespace
} from '@flex-development/docast'

/**
 * Info associated with tags.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface TagData extends Data {}

/**
 * Top-level metadata.
 *
 * Tags should be the only element on their line,
 * except in cases where special meaning is assigned to succeeding text.
 * All text following a tag name, up until the start of the next tag name or a
 * comment closer, is considered to be **tag content**.
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface Tag extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode Namepath}
   * @see {@linkcode TagName}
   * @see {@linkcode TypeMetadata}
   * @see {@linkcode UntypedTagContent}
   * @see {@linkcode Whitespace}
   *
   * @override
   */
  children:
    | [name: TagName, ...UntypedTagContent[]]
    | [name: TagName, Namepath | TypeMetadata, ...UntypedTagContent[]]
    | [
      name: TagName,
      type: TypeMetadata,
      namepath: Namepath,
      ...UntypedTagContent[]
    ]
    | [
      name: TagName,
      whitespace: Whitespace,
      Namepath | TypeMetadata,
      ...UntypedTagContent[]
    ]
    | [
      name: TagName,
      whitespace: Whitespace,
      type: TypeMetadata,
      namepath: Namepath,
      ...UntypedTagContent[]
    ]
    | [
      name: TagName,
      TypeMetadata,
      whitespace: Whitespace,
      namepath: Namepath,
      ...UntypedTagContent[]
    ]
    | [
      name: TagName,
      whitespace: Whitespace,
      type: TypeMetadata,
      whitespace: Whitespace,
      namepath: Namepath,
      ...UntypedTagContent[]
    ]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode TagData}
   *
   * @override
   */
  data?: TagData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'tag'
}

export type { Tag as default, TagData }
