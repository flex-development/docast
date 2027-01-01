/**
 * @file Type Tests - autolink
 * @module docast/content/tests/unit-d/autolink
 */

import type NodeObject from '#tests/types/node-object'
import type { Text } from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../autolink.mts'

describe('unit-d:content/autolink', () => {
  describe('AutolinkContent', () => {
    it('should equal AutolinkContentMap[keyof AutolinkContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.AutolinkContentMap
      type Expect = TestSubject.AutolinkContentMap[K]

      // Expect
      expectTypeOf<TestSubject.AutolinkContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('AutolinkContentMap', () => {
    it('should match NodeObject<Text>', () => {
      expectTypeOf<TestSubject.AutolinkContentMap>()
        .toExtend<NodeObject<Text>>()
    })
  })
})
