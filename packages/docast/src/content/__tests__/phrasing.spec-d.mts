/**
 * @file Type Tests - phrasing
 * @module docast/content/tests/unit-d/phrasing
 */

import type NodeObject from '#tests/types/node-object'
import type {
  Autolink,
  BlockquotePrefix,
  Break,
  CommentLinePrefix,
  Emphasis,
  FootnoteReference,
  Html,
  Image,
  ImageReference,
  InlineCode,
  InlineTag,
  LinePrefix,
  LineSuffix,
  Link,
  LinkReference,
  ListItemIndent,
  StringContentMap,
  Strong,
  Text,
  Whitespace
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../phrasing.mts'

describe('unit-d:content/phrasing', () => {
  describe('PhrasingContent', () => {
    it('should equal PhrasingContentMap[keyof PhrasingContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.PhrasingContentMap
      type Expect = TestSubject.PhrasingContentMap[K]

      // Expect
      expectTypeOf<TestSubject.PhrasingContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('PhrasingContentMap', () => {
    it('should extend StringContentMap', () => {
      expectTypeOf<TestSubject.PhrasingContentMap>()
        .toExtend<StringContentMap>()
    })

    it('should match NodeObject<Autolink>', () => {
      expectTypeOf<TestSubject.PhrasingContentMap>()
        .toExtend<NodeObject<Autolink>>()
    })

    it('should match NodeObject<BlockquotePrefix>', () => {
      expectTypeOf<TestSubject.PhrasingContentMap>()
        .toExtend<NodeObject<BlockquotePrefix>>()
    })

    it('should match NodeObject<Break>', () => {
      expectTypeOf<TestSubject.PhrasingContentMap>()
        .toExtend<NodeObject<Break>>()
    })

    it('should match NodeObject<CommentLinePrefix>', () => {
      expectTypeOf<TestSubject.PhrasingContentMap>()
        .toExtend<NodeObject<CommentLinePrefix>>()
    })

    it('should match NodeObject<Emphasis>', () => {
      expectTypeOf<TestSubject.PhrasingContentMap>()
        .toExtend<NodeObject<Emphasis>>()
    })

    it('should match NodeObject<FootnoteReference>', () => {
      expectTypeOf<TestSubject.PhrasingContentMap>()
        .toExtend<NodeObject<FootnoteReference>>()
    })

    it('should match NodeObject<Html>', () => {
      expectTypeOf<TestSubject.PhrasingContentMap>()
        .toExtend<NodeObject<Html>>()
    })

    it('should match NodeObject<Image>', () => {
      expectTypeOf<TestSubject.PhrasingContentMap>()
        .toExtend<NodeObject<Image>>()
    })

    it('should match NodeObject<ImageReference>', () => {
      expectTypeOf<TestSubject.PhrasingContentMap>()
        .toExtend<NodeObject<ImageReference>>()
    })

    it('should match NodeObject<InlineCode>', () => {
      expectTypeOf<TestSubject.PhrasingContentMap>()
        .toExtend<NodeObject<InlineCode>>()
    })

    it('should match NodeObject<InlineTag>', () => {
      expectTypeOf<TestSubject.PhrasingContentMap>()
        .toExtend<NodeObject<InlineTag>>()
    })

    it('should match NodeObject<LinePrefix>', () => {
      expectTypeOf<TestSubject.PhrasingContentMap>()
        .toExtend<NodeObject<LinePrefix>>()
    })

    it('should match NodeObject<LineSuffix>', () => {
      expectTypeOf<TestSubject.PhrasingContentMap>()
        .toExtend<NodeObject<LineSuffix>>()
    })

    it('should match NodeObject<Link>', () => {
      expectTypeOf<TestSubject.PhrasingContentMap>()
        .toExtend<NodeObject<Link>>()
    })

    it('should match NodeObject<LinkReference>', () => {
      expectTypeOf<TestSubject.PhrasingContentMap>()
        .toExtend<NodeObject<LinkReference>>()
    })

    it('should match NodeObject<ListItemIndent>', () => {
      expectTypeOf<TestSubject.PhrasingContentMap>()
        .toExtend<NodeObject<ListItemIndent>>()
    })

    it('should match NodeObject<Strong>', () => {
      expectTypeOf<TestSubject.PhrasingContentMap>()
        .toExtend<NodeObject<Strong>>()
    })

    it('should match NodeObject<Text>', () => {
      expectTypeOf<TestSubject.PhrasingContentMap>()
        .toExtend<NodeObject<Text>>()
    })

    it('should match NodeObject<Whitespace>', () => {
      expectTypeOf<TestSubject.PhrasingContentMap>()
        .toExtend<NodeObject<Whitespace>>()
    })
  })
})
