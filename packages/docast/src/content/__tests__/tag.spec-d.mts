/**
 * @file Type Tests - tag
 * @module docast/content/tests/unit-d/tag
 */

import type NodeObject from '#tests/types/node-object'
import type {
  BlockContentMap,
  DefinitionContentMap,
  PhrasingContentMap,
  TypeMetadata
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../tag.mts'

describe('unit-d:content/tag', () => {
  describe('TagContent', () => {
    it('should equal TagContentMap[keyof TagContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.TagContentMap
      type Expect = TestSubject.TagContentMap[K]

      // Expect
      expectTypeOf<TestSubject.TagContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('TagContentMap', () => {
    it('should extend BlockContentMap', () => {
      expectTypeOf<TestSubject.TagContentMap>()
        .toExtend<BlockContentMap>()
    })

    it('should extend DefinitionContentMap', () => {
      expectTypeOf<TestSubject.TagContentMap>()
        .toExtend<DefinitionContentMap>()
    })

    it('should extend PhrasingContentMap', () => {
      expectTypeOf<TestSubject.TagContentMap>()
        .toExtend<PhrasingContentMap>()
    })

    it('should match NodeObject<TypeMetadata>', () => {
      expectTypeOf<TestSubject.TagContentMap>()
        .toExtend<NodeObject<TypeMetadata>>()
    })
  })

  describe('UntypedTagContent', () => {
    it('should exclude TypeMetadata from TagContent', () => {
      // Arrange
      type Expect = Exclude<TestSubject.TagContent, TypeMetadata>

      // Expect
      expectTypeOf<TestSubject.UntypedTagContent>().toEqualTypeOf<Expect>()
    })
  })
})
