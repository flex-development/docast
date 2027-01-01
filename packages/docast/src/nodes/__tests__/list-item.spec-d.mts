/**
 * @file Type Tests - ListItem
 * @module docast/nodes/tests/unit-d/ListItem
 */

import type {
  Data,
  ListItemContent,
  ListItemPrefix,
  Parent
} from '@flex-development/docast'
import type {
  Nilable,
  OptionalKeys,
  RequiredKeys
} from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../list-item.mts'

describe('unit-d:nodes/ListItem', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.ListItemData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [ListItemPrefix, ...ListItemContent[]]]', () => {
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('children')
      .toEqualTypeOf<[ListItemPrefix, ...ListItemContent[]]>()
  })

  it('should match [data?: ListItemData | undefined]', () => {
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

  it('should match [type: "listItem"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('type').toEqualTypeOf<'listItem'>()
  })

  describe('ListItemData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
