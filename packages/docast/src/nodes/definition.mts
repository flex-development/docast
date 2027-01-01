/**
 * @file Nodes - Definition
 * @module docast/nodes/Definition
 */

import type {
  BlockquotePrefix,
  Break,
  CommentLinePrefix,
  Data,
  DefinitionDestination,
  DefinitionLabel,
  DefinitionTitle,
  LinePrefix,
  LineSuffix,
  ListItemIndent,
  Parent,
  Whitespace
} from '@flex-development/docast'

/**
 * Info associated with link reference definitions.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface DefinitionData extends Data {}

/**
 * A markdown link reference definition.
 *
 * A label and destination are required; a title is optional.\
 * Whitespace and line endings between these components are retained.
 *
 * The colon after the label is implied.
 *
 * @example
 *  ```markdown
 *  [example]: /url
 *  ```
 * @example
 *  ```markdown
 *  [example]: </url> "title"
 *  ```
 * @example
 *  ```markdown
 *  [example]: /url 'title'
 *  ```
 * @example
 *  ```markdown
 *  [example]: /url (title)
 *  ```
 * @example
 *  ```markdown
 *  [example]:
 *    /url
 *    "title"
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface Definition extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode BlockquotePrefix}
   * @see {@linkcode Break}
   * @see {@linkcode CommentLinePrefix}
   * @see {@linkcode DefinitionDestination}
   * @see {@linkcode DefinitionLabel}
   * @see {@linkcode DefinitionTitle}
   * @see {@linkcode LinePrefix}
   * @see {@linkcode LineSuffix}
   * @see {@linkcode ListItemIndent}
   * @see {@linkcode Whitespace}
   *
   * @override
   */
  children: [
    DefinitionLabel,
    ...(
      | BlockquotePrefix
      | Break
      | CommentLinePrefix
      | DefinitionDestination
      | DefinitionTitle
      | LinePrefix
      | LineSuffix
      | ListItemIndent
      | Whitespace
    )[]
  ]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode DefinitionData}
   *
   * @override
   */
  data?: DefinitionData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'definition'
}

export type { Definition as default, DefinitionData }
