/**
 * @file Type Tests - Break
 * @module docast/nodes/tests/unit-d/Break
 */

import type { Data, Literal } from '@flex-development/docast'
import type {
  Nilable,
  OptionalKeys,
  RequiredKeys
} from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../break.mts'

describe('unit-d:nodes/Break', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.BreakData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Literal', () => {
    expectTypeOf<Subject>().toExtend<Literal>()
  })

  it('should match [blank?: boolean | null | undefined]', () => {
    expectTypeOf<Optional>().extract<'blank'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('blank')
      .toEqualTypeOf<Nilable<boolean>>()
  })

  it('should match [data?: BreakData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [hard?: boolean | null | undefined]', () => {
    expectTypeOf<Optional>().extract<'hard'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('hard')
      .toEqualTypeOf<Nilable<boolean>>()
  })

  it('should match [type: "break"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('type').toEqualTypeOf<'break'>()
  })

  it('should match [value: string]', () => {
    expectTypeOf<Required>().extract<'value'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('value').toEqualTypeOf<string>()
  })

  describe('BreakData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
