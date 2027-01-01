/**
 * @file Type Tests - InlineCode
 * @module docast/nodes/tests/unit-d/InlineCode
 */

import type {
  Data,
  InlineCodeContent,
  InlineCodeSequence,
  Parent
} from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../inline-code.mts'

describe('unit-d:nodes/InlineCode', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.InlineCodeData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [InlineCodeSequence, ...InlineCodeContent[], InlineCodeSequence]]', () => {
    // Arrange
    type Expect = [
      InlineCodeSequence,
      ...InlineCodeContent[],
      InlineCodeSequence
    ]

    // Expect
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('children').toEqualTypeOf<Expect>()
  })

  it('should match [data?: InlineCodeData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "inlineCode"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('type').toEqualTypeOf<'inlineCode'>()
  })

  describe('InlineCodeData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
