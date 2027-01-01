/**
 * @file Nodes - Footnote
 * @module docast/nodes/Footnote
 */

import type { Data, FootnoteContent, Parent } from '@flex-development/docast'

/**
 * Info associated with footnote labels.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface FootnoteData extends Data {}

/**
 * The label of a markdown footnote definition or reference.
 *
 * The enclosing square brackets and leading caret are implied.\
 * Children retain the source spelling of the label without normalizing the
 * identifier.
 *
 * @example
 *  ```markdown
 *  [^note]
 *
 *  [^note]: Footnote text.
 *  ```
 * @example
 *  ```markdown
 *  [^note-1]
 *
 *  [^note-1]: Footnote text.
 *  ```
 * @example
 *  ```markdown
 *  [^NOTE]
 *
 *  [^note]: Footnote text.
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface Footnote extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode FootnoteContent}
   *
   * @override
   */
  children: [FootnoteContent, ...FootnoteContent[]]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode FootnoteData}
   *
   * @override
   */
  data?: FootnoteData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'footnote'
}

export type { Footnote as default, FootnoteData }
