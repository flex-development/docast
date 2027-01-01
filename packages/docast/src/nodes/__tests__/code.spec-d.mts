/**
 * @file Type Tests - Code
 * @module docast/nodes/tests/unit-d/Code
 */

import type {
  CodeContent,
  CodeFence,
  Data,
  Parent
} from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../code.mts'

describe('unit-d:nodes/Code', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.CodeData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [CodeFence, ...CodeContent[], CodeFence] | [CodeFence, ...CodeContent[]] | CodeContent[]]', () => {
    // Arrange
    type Expect =
      | [CodeFence, ...CodeContent[], CodeFence]
      | [CodeFence, ...CodeContent[]]
      | CodeContent[]

    // Expect
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('children').toEqualTypeOf<Expect>()
  })

  it('should match [data?: CodeData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "code"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('type').toEqualTypeOf<'code'>()
  })

  describe('CodeData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
