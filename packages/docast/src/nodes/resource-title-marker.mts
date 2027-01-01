/**
 * @file Nodes - ResourceTitleMarker
 * @module docast/nodes/ResourceTitleMarker
 */

import type {
  Data,
  Literal,
  SerializedResourceTitleMarker
} from '@flex-development/docast'

/**
 * Info associated with resource title markers.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface ResourceTitleMarkerData extends Data {}

/**
 * An opening or closing resource title marker.
 *
 * A resource title marker is a double quote (`"`), single quote (`'`),
 * left parenthesis (`(`), or right parenthesis (`)`).
 *
 * @example
 *  ```markdown
 *  "
 *  '
 *  (
 *  )
 *  ```
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface ResourceTitleMarker extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode ResourceTitleMarkerData}
   *
   * @override
   */
  data?: ResourceTitleMarkerData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'resourceTitleMarker'

  /**
   * The serialized marker.
   *
   * @see {@linkcode SerializedResourceTitleMarker}
   *
   * @override
   */
  value: SerializedResourceTitleMarker
}

export type { ResourceTitleMarker as default, ResourceTitleMarkerData }
