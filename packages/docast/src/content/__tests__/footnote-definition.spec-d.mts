/**
 * @file Type Tests - footnoteDefinition
 * @module docast/content/tests/unit-d/footnoteDefinition
 */

import type NodeObject from '#tests/types/node-object'
import type {
  BlockContentMap,
  DefinitionContentMap,
  Whitespace
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../footnote-definition.mts'

describe('unit-d:content/footnoteDefinition', () => {
  describe('FootnoteDefinitionContent', () => {
    it('should equal FootnoteDefinitionContentMap[keyof FootnoteDefinitionContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.FootnoteDefinitionContentMap
      type Expect = TestSubject.FootnoteDefinitionContentMap[K]

      // Expect
      expectTypeOf<TestSubject.FootnoteDefinitionContent>()
        .toEqualTypeOf<Expect>()
    })
  })

  describe('FootnoteDefinitionContentMap', () => {
    it('should extend BlockContentMap', () => {
      expectTypeOf<TestSubject.FootnoteDefinitionContentMap>()
        .toExtend<BlockContentMap>()
    })

    it('should extend DefinitionContentMap', () => {
      expectTypeOf<TestSubject.FootnoteDefinitionContentMap>()
        .toExtend<DefinitionContentMap>()
    })

    it('should match NodeObject<Whitespace>', () => {
      expectTypeOf<TestSubject.FootnoteDefinitionContentMap>()
        .toExtend<NodeObject<Whitespace>>()
    })
  })
})
