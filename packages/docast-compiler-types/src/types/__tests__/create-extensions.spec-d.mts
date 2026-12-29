/**
 * @file Type Tests - CreateExtensions
 * @module docast-compiler-types/types/tests/unit-d/CreateExtensions
 */

import type {
  Buffer,
  Closer,
  Extension,
  ExtensionList,
  Opener
} from '@flex-development/docast-compiler-types'
import type * as mark from '@flex-development/mark/tree'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../create-extensions.mts'

describe('unit-d:types/CreateExtensions', () => {
  it('should extend mark.CreateExtensions', () => {
    expectTypeOf<TestSubject>().toExtend<mark.CreateExtensions>()
  })

  it('should match [this: void]', () => {
    expectTypeOf<TestSubject>().thisParameter.toEqualTypeOf<void>()
  })

  describe('parameters', () => {
    it('should be callable with [Opener, Closer, Buffer]', () => {
      expectTypeOf<TestSubject>()
        .parameters
        .toEqualTypeOf<[Opener, Closer, Buffer]>()
    })
  })

  describe('returns', () => {
    it('should return Extension | ExtensionList', () => {
      expectTypeOf<TestSubject>()
        .returns
        .toEqualTypeOf<Extension | ExtensionList>()
    })
  })
})
