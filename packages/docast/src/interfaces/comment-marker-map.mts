/**
 * @file Interfaces - CommentMarkerMap
 * @module docast/interfaces/CommentMarkerMap
 */

/**
 * Registry of serialized comment markers.
 *
 * Comment markers form comment openers, comment closers,
 * and comment line prefixes.
 *
 * This interface can be augmented to register custom markers.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface CommentMarkerMap {
 *      sass: '*' | '/' | ' '
 *    }
 *  }
 */
interface CommentMarkerMap {}

export type { CommentMarkerMap as default }
