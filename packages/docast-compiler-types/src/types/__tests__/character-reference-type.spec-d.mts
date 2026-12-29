/**
 * @file Type Tests - CharacterReferenceType
 * @module docast-compiler-types/types/tests/unit-d/CharacterReferenceType
 */

import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../character-reference-type.mts'

describe('unit-d:types/CharacterReferenceType', () => {
  it('should allow "characterReferenceMarkerHexadecimal"', () => {
    expectTypeOf<TestSubject>()
      .extract<'characterReferenceMarkerHexadecimal'>()
      .not.toBeNever()
  })

  it('should allow "characterReferenceMarkerNumeric"', () => {
    expectTypeOf<TestSubject>()
      .extract<'characterReferenceMarkerNumeric'>()
      .not.toBeNever()
  })
})
