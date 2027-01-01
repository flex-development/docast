/**
 * @file Type Tests - List
 * @module docast/nodes/tests/unit-d/List
 */

import type {
  Data,
  ListContent,
  ListItem,
  Parent
} from '@flex-development/docast'
import type {
  Nilable,
  OptionalKeys,
  RequiredKeys
} from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../list.mts'

describe('unit-d:nodes/List', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.ListData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [ListItem, ...ListContent[]]]', () => {
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('children')
      .toEqualTypeOf<[ListItem, ...ListContent[]]>()
  })

  it('should match [data?: ListData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [spread?: boolean | null | undefined]', () => {
    expectTypeOf<Optional>().extract<'spread'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('spread')
      .toEqualTypeOf<Nilable<boolean>>()
  })

  it('should match [type: "list"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('type').toEqualTypeOf<'list'>()
  })

  describe('ListData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
