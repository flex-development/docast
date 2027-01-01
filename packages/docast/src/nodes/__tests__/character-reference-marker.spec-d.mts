/**
 * @file Type Tests - CharacterReferenceMarker
 * @module docast/nodes/tests/unit-d/CharacterReferenceMarker
 */

import type {
  Data,
  Literal,
  SerializedCharacterReferenceMarker
} from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../character-reference-marker.mts'

describe('unit-d:nodes/CharacterReferenceMarker', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.CharacterReferenceMarkerData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Literal', () => {
    expectTypeOf<Subject>().toExtend<Literal>()
  })

  it('should match [data?: CharacterReferenceMarkerData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "characterReferenceMarker"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('type')
      .toEqualTypeOf<'characterReferenceMarker'>()
  })

  it('should match [value: SerializedCharacterReferenceMarker]', () => {
    expectTypeOf<Required>().extract<'value'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('value')
      .toEqualTypeOf<SerializedCharacterReferenceMarker>()
  })

  describe('CharacterReferenceMarkerData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
