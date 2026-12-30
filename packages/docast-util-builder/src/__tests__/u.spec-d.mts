/**
 * @file Type Tests - u
 * @module docast-util-builder/tests/unit-d/u
 */

import type { Comment } from '@flex-development/docast'
import type { Builder } from '@flex-development/docast-util-builder'
import type { Language } from '@flex-development/docmark-util-types'
import type { Type } from '@flex-development/unist-util-types'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../u.mts'

describe('unit-d:u', () => {
  type T = Type<Comment>

  it('should match [this: void]', () => {
    expectTypeOf<typeof TestSubject>().thisParameter.toEqualTypeOf<void>()
  })

  describe('parameters', () => {
    it('should be callable with [T, (Builder<T> | undefined)?]', () => {
      expectTypeOf<typeof TestSubject<T>>()
        .parameters
        .toEqualTypeOf<[T, (Builder<T> | undefined)?]>()
    })
  })

  describe('returns', () => {
    it('should return U', () => {
      // Arrange
      type U = Comment & { lang: Language }

      // Expect
      expectTypeOf<typeof TestSubject<T, U>>().returns.toEqualTypeOf<U>()
    })
  })
})
