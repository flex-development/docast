/**
 * @file Type Tests - Builder
 * @module docast-util-builder/tests/types/unit-d/Builder
 */

import type {
  AnyNode,
  CharacterEscape,
  Code,
  Summary
} from '@flex-development/docast'
import type * as build from '@flex-development/unist-util-builder'
import type { Match, Type } from '@flex-development/unist-util-types'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../builder.mts'

describe('unit-d:types/Builder', () => {
  it('should equal never if T does not extend Type<AnyNode>', () => {
    expectTypeOf<TestSubject<Type>>().toBeNever()
  })

  describe('T extends Type<AnyNode>', () => {
    describe('leaf', () => {
      it('should construct node builders union', () => {
        // Arrange
        type T = Type<Code>
        type Expect = build.Builder<Match<AnyNode, T>>

        // Expect
        expectTypeOf<TestSubject<T>>().toEqualTypeOf<Expect>()
      })
    })

    describe('parent', () => {
      it('should construct node builders union', () => {
        // Arrange
        type T = Type<Summary>
        type Expect = build.Builder<Match<AnyNode, T>>

        // Expect
        expectTypeOf<TestSubject<T>>().toEqualTypeOf<Expect>()
      })

      it('should construct node builders union (`children` tuple)', () => {
        // Arrange
        type T = Type<CharacterEscape>
        type Expect = build.Builder<Match<AnyNode, T>>

        // Expect
        expectTypeOf<TestSubject<T>>().toEqualTypeOf<Expect>()
      })
    })
  })
})
