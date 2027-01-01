/**
 * @file Type Tests - listItem
 * @module docast/content/tests/unit-d/listItem
 */

import type {
  BlockContentMap,
  DefinitionContentMap
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../list-item.mts'

describe('unit-d:content/listItem', () => {
  describe('ListItemContent', () => {
    it('should equal ListItemContentMap[keyof ListItemContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.ListItemContentMap
      type Expect = TestSubject.ListItemContentMap[K]

      // Expect
      expectTypeOf<TestSubject.ListItemContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('ListItemContentMap', () => {
    it('should extend BlockContentMap', () => {
      expectTypeOf<TestSubject.ListItemContentMap>()
        .toExtend<BlockContentMap>()
    })

    it('should extend DefinitionContentMap', () => {
      expectTypeOf<TestSubject.ListItemContentMap>()
        .toExtend<DefinitionContentMap>()
    })
  })
})
