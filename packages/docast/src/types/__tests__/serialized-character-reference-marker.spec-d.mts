/**
 * @file Type Tests - SerializedCharacterReferenceMarker
 * @module docast/types/tests/unit-d/SerializedCharacterReferenceMarker
 */

import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../serialized-character-reference-marker.mts'

describe('unit-d:types/SerializedCharacterReferenceMarker', () => {
  it('should allow "#"', () => {
    expectTypeOf<TestSubject>().extract<'#'>().not.toBeNever()
  })

  it('should allow "#x"', () => {
    expectTypeOf<TestSubject>().extract<'#x'>().not.toBeNever()
  })

  it('should allow "#X"', () => {
    expectTypeOf<TestSubject>().extract<'#X'>().not.toBeNever()
  })
})
