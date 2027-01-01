/**
 * @file Type Aliases - SerializedAttentionMarker
 * @module docast/types/SerializedAttentionMarker
 */

import type { AttentionMarkerMap } from '@flex-development/docast'

/**
 * Union of registered serialized attention markers.
 *
 * To register custom markers, augment {@linkcode AttentionMarkerMap}.\
 * They will be added to this union automatically.
 */
type SerializedAttentionMarker = AttentionMarkerMap[keyof AttentionMarkerMap]

export type { SerializedAttentionMarker as default }
