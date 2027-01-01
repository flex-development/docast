/**
 * @file Type Tests - BlockquotePrefix
 * @module docast/nodes/tests/unit-d/BlockquotePrefix
 */

import type { Data, Parent, Whitespace } from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../blockquote-prefix.mts'

describe('unit-d:nodes/BlockquotePrefix', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.BlockquotePrefixData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [] | [Whitespace]]', () => {
    // Arrange
    type Expect = [] | [Whitespace]

    // Expect
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('children').toEqualTypeOf<Expect>()
  })

  it('should match [data?: BlockquotePrefixData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "blockquotePrefix"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('type')
      .toEqualTypeOf<'blockquotePrefix'>()
  })

  describe('BlockquotePrefixData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
