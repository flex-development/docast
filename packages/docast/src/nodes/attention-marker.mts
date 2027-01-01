/**
 * @file Nodes - AttentionMarker
 * @module docast/nodes/AttentionMarker
 */

import type {
  Data,
  Literal,
  SerializedAttentionMarker
} from '@flex-development/docast'

/**
 * Info associated with attention markers.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface AttentionMarkerData extends Data {}

/**
 * An opening or closing markdown attention marker.
 *
 * @example
 *  ```markdown
 *  *example*
 *  ```
 * @example
 *  ```markdown
 *  _example_
 *  ```
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface AttentionMarker extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode AttentionMarkerData}
   *
   * @override
   */
  data?: AttentionMarkerData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'attentionMarker'

  /**
   * The serialized marker.
   *
   * @see {@linkcode SerializedAttentionMarker}
   *
   * @override
   */
  value: SerializedAttentionMarker
}

export type { AttentionMarkerData, AttentionMarker as default }
