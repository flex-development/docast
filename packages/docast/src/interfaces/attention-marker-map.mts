/**
 * @file Interfaces - AttentionMarkerMap
 * @module docast/interfaces/AttentionMarkerMap
 */

/**
 * Registry of serialized attention markers.
 *
 * Attention markers are used to delimit emphasis and strong emphasis.\
 * By default, asterisks and underscores are supported.
 *
 * This interface can be augmented to register custom attention markers.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface AttentionMarkerMap {
 *      dot: '.'
 *    }
 *  }
 */
interface AttentionMarkerMap {
  asterisk: '*'
  underscore: '_'
}

export type { AttentionMarkerMap as default }
