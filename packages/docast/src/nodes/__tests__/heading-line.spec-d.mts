/**
 * @file Type Tests - HeadingLine
 * @module docast/nodes/tests/unit-d/HeadingLine
 */

import type {
  Data,
  HeadingLineContent,
  HeadingSequence,
  Parent
} from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../heading-line.mts'

describe('unit-d:nodes/HeadingLine', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.HeadingLineData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [HeadingSequence, ...HeadingLineContent[]]]', () => {
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('children')
      .toEqualTypeOf<[HeadingSequence, ...HeadingLineContent[]]>()
  })

  it('should match [data?: HeadingLineData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "headingLine"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('type')
      .toEqualTypeOf<'headingLine'>()
  })

  describe('HeadingLineData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
