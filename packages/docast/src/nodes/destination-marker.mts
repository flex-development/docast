/**
 * @file Nodes - DestinationMarker
 * @module docast/nodes/DestinationMarker
 */

import type { Data, Node } from '@flex-development/docast'

/**
 * Info associated with destination markers.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface DestinationMarkerData extends Data {}

/**
 * An opening or closing destination marker.
 *
 * An opening destination marker is `<`; a closing marker is `>`.\
 * The position within the parent node implies the exact character.
 *
 * @example
 *  ```markdown
 *  <
 *  >
 *  ```
 *
 * @see {@linkcode Node}
 *
 * @extends {Node}
 */
interface DestinationMarker extends Node {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode DestinationMarkerData}
   *
   * @override
   */
  data?: DestinationMarkerData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'destinationMarker'
}

export type { DestinationMarker as default, DestinationMarkerData }
