/**
 * @file Type Tests - Heading
 * @module docast/nodes/tests/unit-d/Heading
 */

import type {
  Data,
  HeadingContent,
  HeadingLine,
  HeadingSequence,
  Parent,
  Whitespace
} from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../heading.mts'

describe('unit-d:nodes/Heading', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.HeadingData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [HeadingSequence, ...HeadingContent[], HeadingSequence, Whitespace] | [HeadingSequence, ...HeadingContent[], HeadingSequence] | [HeadingSequence, ...HeadingContent[]] | [...HeadingContent[], HeadingLine]]', () => {
    // Arrange
    type Expect =
      | [HeadingSequence, ...HeadingContent[], HeadingSequence, Whitespace]
      | [HeadingSequence, ...HeadingContent[], HeadingSequence]
      | [HeadingSequence, ...HeadingContent[]]
      | [...HeadingContent[], HeadingLine]

    // Expect
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('children').toEqualTypeOf<Expect>()
  })

  it('should match [data?: HeadingData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "heading"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('type').toEqualTypeOf<'heading'>()
  })

  describe('HeadingData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
