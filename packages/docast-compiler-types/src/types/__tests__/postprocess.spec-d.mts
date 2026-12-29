/**
 * @file Type Tests - Postprocess
 * @module docast-compiler-types/types/tests/unit-d/Postprocess
 */

import type { Root } from '@flex-development/docast'
import type { CompileContext } from '@flex-development/docast-compiler-types'
import type { Event } from '@flex-development/docmark-util-types'
import type * as mark from '@flex-development/mark/tree'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../postprocess.mts'

describe('unit-d:types/Postprocess', () => {
  it('should extend mark.Postprocess', () => {
    expectTypeOf<TestSubject>().toExtend<mark.Postprocess>()
  })

  it('should match [this: CompileContext]', () => {
    expectTypeOf<TestSubject>().thisParameter.toEqualTypeOf<CompileContext>()
  })

  describe('parameters', () => {
    it('should be callable with [Root, Event[]]', () => {
      expectTypeOf<TestSubject>().parameters.toEqualTypeOf<[Root, Event[]]>()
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
