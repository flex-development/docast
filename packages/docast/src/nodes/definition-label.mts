/**
 * @file Nodes - DefinitionLabel
 * @module docast/nodes/DefinitionLabel
 */

import type {
  Data,
  DefinitionLabelContent,
  Parent
} from '@flex-development/docast'

/**
 * Info associated with definition labels.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface DefinitionLabelData extends Data {}

/**
 * The label of a markdown link reference definition.
 *
 * The enclosing square brackets are implied.\
 * Children preserve the original source spelling, rather than a normalized
 * reference identifier.
 *
 * @example
 *  ```markdown
 *  [Example]: /url
 *  ```
 * @example
 *  ```markdown
 *  [two words]: /url
 *  ```
 * @example
 *  ```markdown
 *  [a\]b]: /url
 *  ```
 * @example
 *  ```markdown
 *  [two
 *  lines]: /url
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface DefinitionLabel extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode DefinitionLabelContent}
   *
   * @override
   */
  children: [DefinitionLabelContent, ...DefinitionLabelContent[]]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode DefinitionLabelData}
   *
   * @override
   */
  data?: DefinitionLabelData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'definitionLabel'
}

export type { DefinitionLabel as default, DefinitionLabelData }
