/**
 * @file Type Tests - definition
 * @module docast/content/tests/unit-d/definition
 */

import type NodeObject from '#tests/types/node-object'
import type {
  Definition,
  FootnoteDefinition
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../definition.mts'

describe('unit-d:content/definition', () => {
  describe('DefinitionContent', () => {
    it('should equal DefinitionContentMap[keyof DefinitionContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.DefinitionContentMap
      type Expect = TestSubject.DefinitionContentMap[K]

      // Expect
      expectTypeOf<TestSubject.DefinitionContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('DefinitionContentMap', () => {
    it('should match NodeObject<Definition>', () => {
      expectTypeOf<TestSubject.DefinitionContentMap>()
        .toExtend<NodeObject<Definition>>()
    })

    it('should match NodeObject<FootnoteDefinition>', () => {
      expectTypeOf<TestSubject.DefinitionContentMap>()
        .toExtend<NodeObject<FootnoteDefinition>>()
    })
  })
})
