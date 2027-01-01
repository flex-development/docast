/**
 * @file Type Tests - codeFence
 * @module docast/content/tests/unit-d/codeFence
 */

import type NodeObject from '#tests/types/node-object'
import type {
  CodeInfo,
  CodeMeta,
  Whitespace
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../code-fence.mts'

describe('unit-d:content/codeFence', () => {
  describe('CodeFenceContent', () => {
    it('should equal CodeFenceContentMap[keyof CodeFenceContentMap]', () => {
      // Arrange
      type K = keyof TestSubject.CodeFenceContentMap
      type Expect = TestSubject.CodeFenceContentMap[K]

      // Expect
      expectTypeOf<TestSubject.CodeFenceContent>().toEqualTypeOf<Expect>()
    })
  })

  describe('CodeFenceContentMap', () => {
    it('should match NodeObject<CodeInfo>', () => {
      expectTypeOf<TestSubject.CodeFenceContentMap>()
        .toExtend<NodeObject<CodeInfo>>()
    })

    it('should match NodeObject<CodeMeta>', () => {
      expectTypeOf<TestSubject.CodeFenceContentMap>()
        .toExtend<NodeObject<CodeMeta>>()
    })

    it('should match NodeObject<Whitespace>', () => {
      expectTypeOf<TestSubject.CodeFenceContentMap>()
        .toExtend<NodeObject<Whitespace>>()
    })
  })
})
