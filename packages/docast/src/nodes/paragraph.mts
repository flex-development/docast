/**
 * @file Nodes - Paragraph
 * @module docast/nodes/Paragraph
 */

import type { Data, Parent, PhrasingContent } from '@flex-development/docast'

/**
 * Info associated with paragraphs.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface ParagraphData extends Data {}

/**
 * A markdown paragraph.
 *
 * @example
 *  ```markdown
 *  Hello world.
 *  ```
 * @example
 *  ```markdown
 *  A *formatted* paragraph.
 *  ```
 * @example
 *  ```markdown
 *  First line.
 *  Second line.
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface Paragraph extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode PhrasingContent}
   *
   * @override
   */
  children: [PhrasingContent, ...PhrasingContent[]]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode ParagraphData}
   *
   * @override
   */
  data?: ParagraphData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'paragraph'
}

export type { Paragraph as default, ParagraphData }
