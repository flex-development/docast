/**
 * @file Type Tests - CharacterReference
 * @module docast/nodes/tests/unit-d/CharacterReference
 */

import type {
  CharacterReferenceMarker,
  CharacterReferenceValue,
  Data,
  Parent
} from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../character-reference.mts'

describe('unit-d:nodes/CharacterReference', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.CharacterReferenceData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [CharacterReferenceValue] | [CharacterReferenceMarker, CharacterReferenceValue]]', () => {
    // Arrange
    type Expect =
      | [CharacterReferenceValue]
      | [CharacterReferenceMarker, CharacterReferenceValue]

    // Expect
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('children').toEqualTypeOf<Expect>()
  })

  it('should match [data?: CharacterReferenceData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "characterReference"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('type')
      .toEqualTypeOf<'characterReference'>()
  })

  describe('CharacterReferenceData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
