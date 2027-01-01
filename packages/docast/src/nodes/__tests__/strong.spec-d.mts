/**
 * @file Type Tests - Strong
 * @module docast/nodes/tests/unit-d/Strong
 */

import type {
  Data,
  Parent,
  PhrasingContent,
  StrongSequence
} from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../strong.mts'

describe('unit-d:nodes/Strong', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.StrongData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [StrongSequence, ...PhrasingContent[], StrongSequence]]', () => {
    // Arrange
    type Expect = [StrongSequence, ...PhrasingContent[], StrongSequence]

    // Expect
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('children').toEqualTypeOf<Expect>()
  })

  it('should match [data?: StrongData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "strong"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('type').toEqualTypeOf<'strong'>()
  })

  describe('StrongData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
