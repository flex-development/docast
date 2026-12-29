/**
 * @file Type Tests - Transform
 * @module docast-compiler-types/types/tests/unit-d/Transform
 */

import type { Root } from '@flex-development/docast'
import type * as mark from '@flex-development/mark/tree'
import type { Nilable } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../transform.mts'

describe('unit-d:types/Transform', () => {
  it('should extend mark.Transform', () => {
    expectTypeOf<TestSubject>().toExtend<mark.Transform>()
  })

  it('should match [this: void]', () => {
    expectTypeOf<TestSubject>().thisParameter.toEqualTypeOf<void>()
  })

  describe('parameters', () => {
    it('should be callable with [Root]', () => {
      expectTypeOf<TestSubject>().parameters.toEqualTypeOf<[Root]>()
    })
  })

  describe('returns', () => {
    it('should return Root | null | undefined | void', () => {
      expectTypeOf<TestSubject>().returns.toEqualTypeOf<Nilable<Root | void>>()
    })
  })
})
