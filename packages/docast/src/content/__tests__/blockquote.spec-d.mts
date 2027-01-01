/**
 * @file Type Tests - blockquote
 * @module docast/content/tests/unit-d/blockquote
 */

import type {
  BlockContentMap,
  DefinitionContentMap
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../blockquote.mts'

describe('unit-d:content/blockquote', () => {
  describe('BlockquoteContent', () => {
    it('should equal BlockquoteContentMap[keyof BlockquoteContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.BlockquoteContentMap
      type Expect = TestSubject.BlockquoteContentMap[K]

      // Expect
      expectTypeOf<TestSubject.BlockquoteContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('BlockquoteContentMap', () => {
    it('should extend BlockContentMap', () => {
      expectTypeOf<TestSubject.BlockquoteContentMap>()
        .toExtend<BlockContentMap>()
    })

    it('should extend DefinitionContentMap', () => {
      expectTypeOf<TestSubject.BlockquoteContentMap>()
        .toExtend<DefinitionContentMap>()
    })
  })
})
