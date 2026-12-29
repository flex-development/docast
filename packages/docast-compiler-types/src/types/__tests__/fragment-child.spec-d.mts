/**
 * @file Type Tests - FragmentChild
 * @module docast-compiler-types/types/tests/unit-d/FragmentChild
 */

import type { FragmentChildMap } from '@flex-development/docast-compiler-types'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../fragment-child.mts'

describe('unit-d:types/FragmentChild', () => {
  it('should equal FragmentChildMap[keyof FragmentChildMap]', () => {
    // Arrange
    type Expect = FragmentChildMap[keyof FragmentChildMap]

    // Expect
    expectTypeOf<TestSubject>().toEqualTypeOf<Expect>()
  })
})
