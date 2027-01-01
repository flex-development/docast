/**
 * @file Type Tests - StrongSequence
 * @module docast/nodes/tests/unit-d/StrongSequence
 */

import type { AttentionMarker, Data, Parent } from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../strong-sequence.mts'

describe('unit-d:nodes/StrongSequence', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.StrongSequenceData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [AttentionMarker, AttentionMarker]]', () => {
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('children')
      .toEqualTypeOf<[AttentionMarker, AttentionMarker]>()
  })

  it('should match [data?: StrongSequenceData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "strongSequence"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('type')
      .toEqualTypeOf<'strongSequence'>()
  })

  describe('StrongSequenceData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
