/**
 * @file Type Tests - definitionLabel
 * @module docast/content/tests/unit-d/definitionLabel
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
import type * as TestSubject from '../definition-label.mts'

describe('unit-d:content/definitionLabel', () => {
  describe('DefinitionLabelContent', () => {
    it('should equal DefinitionLabelContentMap[keyof DefinitionLabelContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.DefinitionLabelContentMap
      type Expect = TestSubject.DefinitionLabelContentMap[K]

      // Expect
      expectTypeOf<TestSubject.DefinitionLabelContent>()
        .toEqualTypeOf<Expect>()
    })
  })

  describe('DefinitionLabelContentMap', () => {
    it('should extend StringContentMap', () => {
      expectTypeOf<TestSubject.DefinitionLabelContentMap>()
        .toExtend<StringContentMap>()
    })

    it('should match NodeObject<BlockquotePrefix>', () => {
      expectTypeOf<TestSubject.DefinitionLabelContentMap>()
        .toExtend<NodeObject<BlockquotePrefix>>()
    })

    it('should match NodeObject<Break>', () => {
      expectTypeOf<TestSubject.DefinitionLabelContentMap>()
        .toExtend<NodeObject<Break>>()
    })

    it('should match NodeObject<CommentLinePrefix>', () => {
      expectTypeOf<TestSubject.DefinitionLabelContentMap>()
        .toExtend<NodeObject<CommentLinePrefix>>()
    })

    it('should match NodeObject<LinePrefix>', () => {
      expectTypeOf<TestSubject.DefinitionLabelContentMap>()
        .toExtend<NodeObject<LinePrefix>>()
    })

    it('should match NodeObject<LineSuffix>', () => {
      expectTypeOf<TestSubject.DefinitionLabelContentMap>()
        .toExtend<NodeObject<LineSuffix>>()
    })

    it('should match NodeObject<ListItemIndent>', () => {
      expectTypeOf<TestSubject.DefinitionLabelContentMap>()
        .toExtend<NodeObject<ListItemIndent>>()
    })

    it('should match NodeObject<Text>', () => {
      expectTypeOf<TestSubject.DefinitionLabelContentMap>()
        .toExtend<NodeObject<Text>>()
    })

    it('should match NodeObject<Whitespace>', () => {
      expectTypeOf<TestSubject.DefinitionLabelContentMap>()
        .toExtend<NodeObject<Whitespace>>()
    })
  })
})
