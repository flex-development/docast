/**
 * @file Nodes - DefinitionTitle
 * @module docast/nodes/DefinitionTitle
 */

import type {
  Data,
  DefinitionTitleContent,
  DefinitionTitleMarker,
  Parent
} from '@flex-development/docast'

/**
 * Info associated with definition titles.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface DefinitionTitleData extends Data {}

/**
 * The optional title of a markdown link reference definition.
 *
 * The delimiters and source spelling of the title are retained.\
 * Empty titles are permitted.
 *
 * @example
 *  ```markdown
 *  [example]: /url "title"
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
 *  [example]: /url ""
 *  ```
 * @example
 *  ```markdown
 *  [example]: /url "two
 *  lines"
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface DefinitionTitle extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode DefinitionTitleContent}
   * @see {@linkcode DefinitionTitleMarker}
   *
   * @override
   */
  children: [
    DefinitionTitleMarker,
    ...DefinitionTitleContent[],
    DefinitionTitleMarker
  ]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode DefinitionTitleData}
   *
   * @override
   */
  data?: DefinitionTitleData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'definitionTitle'
}

export type { DefinitionTitle as default, DefinitionTitleData }
