/**
 * @file Nodes - CharacterReferenceMarker
 * @module docast/nodes/CharacterReferenceMarker
 */

import type {
  Data,
  Literal,
  SerializedCharacterReferenceMarker
} from '@flex-development/docast'

/**
 * Info associated with character reference markers.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface CharacterReferenceMarkerData extends Data {}

/**
 * The numeric prefix of a markdown character reference.
 *
 * The ampersand and terminating semicolon are implied
 * by the enclosing character reference.\
 * A named character reference has no numeric prefix.
 *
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
 *  &#X26;
 *  ```
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface CharacterReferenceMarker extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode CharacterReferenceMarkerData}
   *
   * @override
   */
  data?: CharacterReferenceMarkerData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'characterReferenceMarker'

  /**
   * The serialized numeric prefix.
   *
   * @see {@linkcode SerializedCharacterReferenceMarker}
   *
   * @override
   */
  value: SerializedCharacterReferenceMarker
}

export type {
  CharacterReferenceMarkerData,
  CharacterReferenceMarker as default
}
