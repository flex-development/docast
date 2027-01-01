/**
 * @file Type Tests - Emphasis
 * @module docast/nodes/tests/unit-d/Emphasis
 */

import type {
  AttentionMarker,
  Data,
  Parent,
  PhrasingContent
} from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../emphasis.mts'

describe('unit-d:nodes/Emphasis', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.EmphasisData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [AttentionMarker, ...PhrasingContent[], AttentionMarker]]', () => {
    // Arrange
    type Expect = [AttentionMarker, ...PhrasingContent[], AttentionMarker]

    // Expect
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('children').toEqualTypeOf<Expect>()
  })

  it('should match [data?: EmphasisData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "emphasis"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('type').toEqualTypeOf<'emphasis'>()
  })

  describe('EmphasisData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
