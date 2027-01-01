/**
 * @file Nodes - CharacterEscape
 * @module docast/nodes/CharacterEscape
 */

import type {
  CharacterEscapeValue,
  Data,
  Parent
} from '@flex-development/docast'

/**
 * Info associated with character escape sequences.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface CharacterEscapeData extends Data {}

/**
 * A character escape sequence.
 *
 * The leading backslash is implied by the node type.\
 * The child represents the escaped character.
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface CharacterEscape extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode CharacterEscapeValue}
   *
   * @override
   */
  children: [CharacterEscapeValue]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode CharacterEscapeData}
   *
   * @override
   */
  data?: CharacterEscapeData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'characterEscape'
}

export type { CharacterEscapeData, CharacterEscape as default }
