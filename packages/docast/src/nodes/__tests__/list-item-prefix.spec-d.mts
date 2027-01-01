/**
 * @file Type Tests - ListItemPrefix
 * @module docast/nodes/tests/unit-d/ListItemPrefix
 */

import type {
  Data,
  ListItemMarker,
  Parent,
  Whitespace
} from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../list-item-prefix.mts'

describe('unit-d:nodes/ListItemPrefix', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.ListItemPrefixData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [ListItemMarker, ...Whitespace[]]]', () => {
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('children')
      .toEqualTypeOf<[ListItemMarker, ...Whitespace[]]>()
  })

  it('should match [data?: ListItemPrefixData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "listItemPrefix"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('type')
      .toEqualTypeOf<'listItemPrefix'>()
  })

  describe('ListItemPrefixData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
