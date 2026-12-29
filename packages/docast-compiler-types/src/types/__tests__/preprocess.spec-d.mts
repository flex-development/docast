/**
 * @file Type Tests - Preprocess
 * @module docast-compiler-types/types/tests/unit-d/Preprocess
 */

import type { Root } from '@flex-development/docast'
import type { CompileContext } from '@flex-development/docast-compiler-types'
import type { Event } from '@flex-development/docmark-util-types'
import type * as mark from '@flex-development/mark/tree'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../preprocess.mts'

describe('unit-d:types/Preprocess', () => {
  it('should extend mark.Preprocess', () => {
    expectTypeOf<TestSubject>().toExtend<mark.Preprocess>()
  })

  it('should match [this: CompileContext]', () => {
    expectTypeOf<TestSubject>().thisParameter.toEqualTypeOf<CompileContext>()
  })

  describe('parameters', () => {
    it('should be callable with [Event[], Root]', () => {
      expectTypeOf<TestSubject>().parameters.toEqualTypeOf<[Event[], Root]>()
    })
  })

  describe('returns', () => {
    it('should return null | undefined | void', () => {
      expectTypeOf<TestSubject>()
        .returns
        .toEqualTypeOf<null | undefined | void>()
    })
  })
})
