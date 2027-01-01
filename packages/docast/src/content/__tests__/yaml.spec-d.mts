/**
 * @file Type Tests - yaml
 * @module docast/content/tests/unit-d/yaml
 */

import type NodeObject from '#tests/types/node-object'
import type {
  Break,
  CommentLinePrefix,
  Whitespace,
  YamlValue
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../yaml.mts'

describe('unit-d:content/yaml', () => {
  describe('YamlContent', () => {
    it('should equal YamlContentMap[keyof YamlContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.YamlContentMap
      type Expect = TestSubject.YamlContentMap[K]

      // Expect
      expectTypeOf<TestSubject.YamlContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('YamlContentMap', () => {
    it('should match NodeObject<Break>', () => {
      expectTypeOf<TestSubject.YamlContentMap>()
        .toExtend<NodeObject<Break>>()
    })

    it('should match NodeObject<CommentLinePrefix>', () => {
      expectTypeOf<TestSubject.YamlContentMap>()
        .toExtend<NodeObject<CommentLinePrefix>>()
    })

    it('should match NodeObject<Whitespace>', () => {
      expectTypeOf<TestSubject.YamlContentMap>()
        .toExtend<NodeObject<Whitespace>>()
    })

    it('should match NodeObject<YamlValue>', () => {
      expectTypeOf<TestSubject.YamlContentMap>()
        .toExtend<NodeObject<YamlValue>>()
    })
  })
})
