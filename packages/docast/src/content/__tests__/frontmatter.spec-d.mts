/**
 * @file Type Tests - frontmatter
 * @module docast/content/tests/unit-d/frontmatter
 */

import type NodeObject from '#tests/types/node-object'
import type { Yaml } from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../frontmatter.mts'

describe('unit-d:content/frontmatter', () => {
  describe('FrontmatterContent', () => {
    it('should equal FrontmatterContentMap[keyof FrontmatterContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.FrontmatterContentMap
      type Expect = TestSubject.FrontmatterContentMap[K]

      // Expect
      expectTypeOf<TestSubject.FrontmatterContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('FrontmatterContentMap', () => {
    it('should match NodeObject<Yaml>', () => {
      expectTypeOf<TestSubject.FrontmatterContentMap>()
        .toExtend<NodeObject<Yaml>>()
    })
  })
})
