/**
 * @file Nodes - CharacterReferenceValue
 * @module docast/nodes/CharacterReferenceValue
 */

import type { Data, Literal } from '@flex-development/docast'

/**
 * Info associated with character reference values.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface CharacterReferenceValueData extends Data {}

/**
 * The value of a character reference.
 *
 * The value represents a named character reference,
 * a decimal character reference, or a hexadecimal character reference.
 *
 * The original spelling, including case and leading zeros, is retained rather
 * than decoding it to a character.
 *
 * @example
 *  ```markdown
 *  amp
 *  ```
 * @example
 *  ```markdown
 *  NotEqualTilde
 *  ```
 * @example
 *  ```markdown
 *  38
 *  ```
 * @example
 *  ```markdown
 *  26
 *  ```
 * @example
 *  ```markdown
 *  0026
 *  ```
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface CharacterReferenceValue extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode CharacterReferenceValueData}
   *
   * @override
   */
  data?: CharacterReferenceValueData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'characterReferenceValue'

  /**
   * The serialized reference value.
   *
   * @override
   */
  value: string
}

export type { CharacterReferenceValueData, CharacterReferenceValue as default }
