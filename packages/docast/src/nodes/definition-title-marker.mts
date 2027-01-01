/**
 * @file Nodes - DefinitionTitleMarker
 * @module docast/nodes/DefinitionTitleMarker
 */

import type {
  Data,
  Literal,
  SerializedDefinitionTitleMarker
} from '@flex-development/docast'

/**
 * Info associated with definition title markers.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface DefinitionTitleMarkerData extends Data {}

/**
 * An opening or closing marker of a markdown link reference definition title.
 *
 * Titles may be delimited by single quotes, double quotes, or parentheses.\
 * An opening parenthesis pairs with a closing parenthesis.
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
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface DefinitionTitleMarker extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode DefinitionTitleMarkerData}
   *
   * @override
   */
  data?: DefinitionTitleMarkerData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'definitionTitleMarker'

  /**
   * The serialized title marker.
   *
   * @see {@linkcode SerializedDefinitionTitleMarker}
   *
   * @override
   */
  value: SerializedDefinitionTitleMarker
}

export type { DefinitionTitleMarker as default, DefinitionTitleMarkerData }
