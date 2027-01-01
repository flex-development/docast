/**
 * @file Type Tests - definitionTitle
 * @module docast/content/tests/unit-d/definitionTitle
 */

import type NodeObject from '#tests/types/node-object'
import type {
  BlockquotePrefix,
  Break,
  CommentLinePrefix,
  LinePrefix,
  LineSuffix,
  ListItemIndent,
  StringContentMap,
  Text,
  Whitespace
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../definition-title.mts'

describe('unit-d:content/definitionTitle', () => {
  describe('DefinitionTitleContent', () => {
    it('should equal DefinitionTitleContentMap[keyof DefinitionTitleContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.DefinitionTitleContentMap
      type Expect = TestSubject.DefinitionTitleContentMap[K]

      // Expect
      expectTypeOf<TestSubject.DefinitionTitleContent>()
        .toEqualTypeOf<Expect>()
    })
  })

  describe('DefinitionTitleContentMap', () => {
    it('should extend StringContentMap', () => {
      expectTypeOf<TestSubject.DefinitionTitleContentMap>()
        .toExtend<StringContentMap>()
    })

    it('should match NodeObject<BlockquotePrefix>', () => {
      expectTypeOf<TestSubject.DefinitionTitleContentMap>()
        .toExtend<NodeObject<BlockquotePrefix>>()
    })

    it('should match NodeObject<Break>', () => {
      expectTypeOf<TestSubject.DefinitionTitleContentMap>()
        .toExtend<NodeObject<Break>>()
    })

    it('should match NodeObject<CommentLinePrefix>', () => {
      expectTypeOf<TestSubject.DefinitionTitleContentMap>()
        .toExtend<NodeObject<CommentLinePrefix>>()
    })

    it('should match NodeObject<LinePrefix>', () => {
      expectTypeOf<TestSubject.DefinitionTitleContentMap>()
        .toExtend<NodeObject<LinePrefix>>()
    })

    it('should match NodeObject<LineSuffix>', () => {
      expectTypeOf<TestSubject.DefinitionTitleContentMap>()
        .toExtend<NodeObject<LineSuffix>>()
    })

    it('should match NodeObject<ListItemIndent>', () => {
      expectTypeOf<TestSubject.DefinitionTitleContentMap>()
        .toExtend<NodeObject<ListItemIndent>>()
    })

    it('should match NodeObject<Text>', () => {
      expectTypeOf<TestSubject.DefinitionTitleContentMap>()
        .toExtend<NodeObject<Text>>()
    })

    it('should match NodeObject<Whitespace>', () => {
      expectTypeOf<TestSubject.DefinitionTitleContentMap>()
        .toExtend<NodeObject<Whitespace>>()
    })
  })
})
