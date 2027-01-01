/**
 * @file Nodes - CharacterReference
 * @module docast/nodes/CharacterReference
 */

import type {
  CharacterReferenceMarker,
  CharacterReferenceValue,
  Data,
  Parent
} from '@flex-development/docast'

/**
 * Info associated with character references.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface CharacterReferenceData extends Data {}

/**
 * A named or numeric markdown character reference.
 *
 * Numeric references include a numeric prefix child followed by a value child;
 * named references contain only a value child.
 *
 * All character references begin with an ampersand (`&`)
 * and end with a semicolon (`;`).\
 * The markers are implied by the node type.
 *
 * @example
 *  ```markdown
 *  &amp;
 *  ```
 * @example
 *  ```markdown
 *  &NotEqualTilde;
 *  ```
 * @example
 *  ```markdown
 *  &#38;
 *  ```
 * @example
 *  ```markdown
 *  &#x26;
 *  ```
 * @example
 *  ```markdown
 *  &#X0026;
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface CharacterReference extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode CharacterReferenceMarker}
   * @see {@linkcode CharacterReferenceValue}
   *
   * @override
   */
  children:
    | [CharacterReferenceValue]
    | [CharacterReferenceMarker, CharacterReferenceValue]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode CharacterReferenceData}
   *
   * @override
   */
  data?: CharacterReferenceData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'characterReference'
}

export type { CharacterReferenceData, CharacterReference as default }
