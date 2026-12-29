/**
 * @file Type Tests - Handle
 * @module docast-compiler-types/types/tests/unit-d/Handle
 */

import type { CompileContext } from '@flex-development/docast-compiler-types'
import type { Token } from '@flex-development/docmark-util-types'
import type * as mark from '@flex-development/mark/tree'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../handle.mts'

describe('unit-d:types/Handle', () => {
  it('should extend mark.Handle', () => {
    expectTypeOf<TestSubject>().toExtend<mark.Handle>()
  })

  it('should match [this: CompileContext]', () => {
    expectTypeOf<TestSubject>().thisParameter.toEqualTypeOf<CompileContext>()
  })

  describe('parameters', () => {
    it('should be callable with [Token<T>]', () => {
      // Arrange
      type T = 'comment'

      // Expect
      expectTypeOf<TestSubject<T>>().parameters.toEqualTypeOf<[Token<T>]>()
    })
  })

  describe('returns', () => {
    it('should return null | undefined | void', () => {
      expectTypeOf<TestSubject>()
        .returns
        .toEqualTypeOf<null | undefined | void>()
    })
  })
})
