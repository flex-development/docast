/**
 * @file Nodes - FootnoteReference
 * @module docast/nodes/FootnoteReference
 */

import type { Data, Footnote, Parent } from '@flex-development/docast'

/**
 * Info associated with footnote references.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface FootnoteReferenceData extends Data {}

/**
 * A markdown footnote reference.
 *
 * The footnote label identifies the associated footnote definition.\
 * Its original spelling is retained.
 *
 * @example
 *  ```markdown
 *  Text with a footnote.[^note]
 *
 *  [^note]: Footnote text.
 *  ```
 * @example
 *  ```markdown
 *  [^note-1]
 *
 *  [^note-1]: Footnote text.
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface FootnoteReference extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode Footnote}
   *
   * @override
   */
  children: [Footnote]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode FootnoteReferenceData}
   *
   * @override
   */
  data?: FootnoteReferenceData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'footnoteReference'
}

export type { FootnoteReference as default, FootnoteReferenceData }
