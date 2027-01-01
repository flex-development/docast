/**
 * @file Type Tests - block
 * @module docast/content/tests/unit-d/block
 */

import type NodeObject from '#tests/types/node-object'
import type {
  Blockquote,
  BlockquotePrefix,
  Break,
  Code,
  CommentLinePrefix,
  Heading,
  Html,
  LinePrefix,
  LineSuffix,
  List,
  ListItemIndent,
  Paragraph,
  ThematicBreak
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../block.mts'

describe('unit-d:content/block', () => {
  describe('BlockContent', () => {
    it('should equal BlockContentMap[keyof BlockContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.BlockContentMap
      type Expect = TestSubject.BlockContentMap[K]

      // Expect
      expectTypeOf<TestSubject.BlockContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('BlockContentMap', () => {
    it('should match NodeObject<Blockquote>', () => {
      expectTypeOf<TestSubject.BlockContentMap>()
        .toExtend<NodeObject<Blockquote>>()
    })

    it('should match NodeObject<BlockquotePrefix>', () => {
      expectTypeOf<TestSubject.BlockContentMap>()
        .toExtend<NodeObject<BlockquotePrefix>>()
    })

    it('should match NodeObject<Break>', () => {
      expectTypeOf<TestSubject.BlockContentMap>()
        .toExtend<NodeObject<Break>>()
    })

    it('should match NodeObject<Code>', () => {
      expectTypeOf<TestSubject.BlockContentMap>()
        .toExtend<NodeObject<Code>>()
    })

    it('should match NodeObject<CommentLinePrefix>', () => {
      expectTypeOf<TestSubject.BlockContentMap>()
        .toExtend<NodeObject<CommentLinePrefix>>()
    })

    it('should match NodeObject<Heading>', () => {
      expectTypeOf<TestSubject.BlockContentMap>()
        .toExtend<NodeObject<Heading>>()
    })

    it('should match NodeObject<Html>', () => {
      expectTypeOf<TestSubject.BlockContentMap>()
        .toExtend<NodeObject<Html>>()
    })

    it('should match NodeObject<LinePrefix>', () => {
      expectTypeOf<TestSubject.BlockContentMap>()
        .toExtend<NodeObject<LinePrefix>>()
    })

    it('should match NodeObject<LineSuffix>', () => {
      expectTypeOf<TestSubject.BlockContentMap>()
        .toExtend<NodeObject<LineSuffix>>()
    })

    it('should match NodeObject<List>', () => {
      expectTypeOf<TestSubject.BlockContentMap>()
        .toExtend<NodeObject<List>>()
    })

    it('should match NodeObject<ListItemIndent>', () => {
      expectTypeOf<TestSubject.BlockContentMap>()
        .toExtend<NodeObject<ListItemIndent>>()
    })

    it('should match NodeObject<Paragraph>', () => {
      expectTypeOf<TestSubject.BlockContentMap>()
        .toExtend<NodeObject<Paragraph>>()
    })

    it('should match NodeObject<ThematicBreak>', () => {
      expectTypeOf<TestSubject.BlockContentMap>()
        .toExtend<NodeObject<ThematicBreak>>()
    })
  })
})
