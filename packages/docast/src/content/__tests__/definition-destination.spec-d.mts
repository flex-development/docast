/**
 * @file Type Tests - definitionDestination
 * @module docast/content/tests/unit-d/definitionDestination
 */

import type NodeObject from '#tests/types/node-object'
import type {
  StringContentMap,
  Text,
  Whitespace
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../definition-destination.mts'

describe('unit-d:content/definitionDestination', () => {
  describe('DefinitionDestinationContent', () => {
    it('should equal DefinitionDestinationContentMap[keyof DefinitionDestinationContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.DefinitionDestinationContentMap
      type Expect = TestSubject.DefinitionDestinationContentMap[K]

      // Expect
      expectTypeOf<TestSubject.DefinitionDestinationContent>()
        .toEqualTypeOf<Expect>()
    })
  })

  describe('DefinitionDestinationContentMap', () => {
    it('should extend StringContentMap', () => {
      expectTypeOf<TestSubject.DefinitionDestinationContentMap>()
        .toExtend<StringContentMap>()
    })

    it('should match NodeObject<Text>', () => {
      expectTypeOf<TestSubject.DefinitionDestinationContentMap>()
        .toExtend<NodeObject<Text>>()
    })

    it('should match NodeObject<Whitespace>', () => {
      expectTypeOf<TestSubject.DefinitionDestinationContentMap>()
        .toExtend<NodeObject<Whitespace>>()
    })
  })
})
