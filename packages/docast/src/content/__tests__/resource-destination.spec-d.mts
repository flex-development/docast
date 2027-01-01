/**
 * @file Type Tests - resourceDestination
 * @module docast/content/tests/unit-d/resourceDestination
 */

import type NodeObject from '#tests/types/node-object'
import type {
  StringContentMap,
  Text,
  Whitespace
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../resource-destination.mts'

describe('unit-d:content/resourceDestination', () => {
  describe('ResourceDestinationContent', () => {
    it('should equal ResourceDestinationContentMap[keyof ResourceDestinationContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.ResourceDestinationContentMap
      type Expect = TestSubject.ResourceDestinationContentMap[K]

      // Expect
      expectTypeOf<TestSubject.ResourceDestinationContent>()
        .toEqualTypeOf<Expect>()
    })
  })

  describe('ResourceDestinationContentMap', () => {
    it('should extend StringContentMap', () => {
      expectTypeOf<TestSubject.ResourceDestinationContentMap>()
        .toExtend<StringContentMap>()
    })

    it('should match NodeObject<Text>', () => {
      expectTypeOf<TestSubject.ResourceDestinationContentMap>()
        .toExtend<NodeObject<Text>>()
    })

    it('should match NodeObject<Whitespace>', () => {
      expectTypeOf<TestSubject.ResourceDestinationContentMap>()
        .toExtend<NodeObject<Whitespace>>()
    })
  })
})
