/**
 * @file Type Aliases - CharacterReferenceType
 * @module docast-compiler-types/types/CharacterReferenceType
 */

/**
 * Union of markdown character reference types.
 */
type CharacterReferenceType =
  | 'characterReferenceMarkerHexadecimal'
  | 'characterReferenceMarkerNumeric'

export type { CharacterReferenceType as default }
