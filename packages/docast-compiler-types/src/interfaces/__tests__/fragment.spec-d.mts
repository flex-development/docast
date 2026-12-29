/**
 * @file Type Tests - Fragment
 * @module docast-compiler-types/interfaces/tests/unit-d/Fragment
 */

import type { Parent } from '@flex-development/docast'
import type { FragmentChild } from '@flex-development/docast-compiler-types'
import type * as mark from '@flex-development/mark/tree'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../fragment.mts'

describe('unit-d:interfaces/Fragment', () => {
  it('should extend Parent', () => {
    expectTypeOf<TestSubject>().toExtend<Parent>()
  })

  it('should extend mark.Fragment', () => {
    expectTypeOf<TestSubject>().toExtend<mark.Fragment>()
  })

  it('should match [children: FragmentChild[]]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('children')
      .toEqualTypeOf<FragmentChild[]>()
  })

  it('should match [type: "fragment"]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('type')
      .toEqualTypeOf<'fragment'>()
  })
})
