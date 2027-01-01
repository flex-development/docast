/**
 * @file Nodes - FootnoteDefinition
 * @module docast/nodes/FootnoteDefinition
 */

import type {
  Data,
  Footnote,
  FootnoteDefinitionContent,
  Parent
} from '@flex-development/docast'

/**
 * Info associated with footnote definitions.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface FootnoteDefinitionData extends Data {}

/**
 * A markdown footnote definition.
 *
 * The colon after the footnote label is implied.\
 * Children represent the body of the definition and its source layout,
 * including continued lines.
 *
 * @example
 *  ```markdown
 *  [^note]: Footnote text.
 *  ```
 * @example
 *  ```markdown
 *  [^note]: First paragraph.
 *
 *      Second paragraph.
 *  ```
 * @example
 *  ```markdown
 *  [^note]:
 *      - item
 *      - another item
 *  ```
 * @example
 *  ```markdown
 *  [^note]:
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface FootnoteDefinition extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode FootnoteDefinitionContent}
   * @see {@linkcode Footnote}
   *
   * @override
   */
  children: [Footnote, ...FootnoteDefinitionContent[]]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode FootnoteDefinitionData}
   *
   * @override
   */
  data?: FootnoteDefinitionData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'footnoteDefinition'
}

export type { FootnoteDefinition as default, FootnoteDefinitionData }
