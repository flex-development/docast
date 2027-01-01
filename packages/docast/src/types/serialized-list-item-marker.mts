/**
 * @file Type Aliases - SerializedListItemMarker
 * @module docast/types/SerializedListItemMarker
 */

/**
 * Union of serialized ordered and unordered list item markers.
 */
type SerializedListItemMarker = '*' | '+' | '-' | `${number}.` | `${number})`

export type { SerializedListItemMarker as default }
