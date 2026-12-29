/**
 * @file Type Tests - Extensions
 * @module docast-compiler-types/types/tests/unit-d/Extensions
 */

import type {
  ExtensionPack,
  ExtensionPackList
} from '@flex-development/docast-compiler-types'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../extensions.mts'

describe('unit-d:types/Extensions', () => {
  it('should allow ExtensionPack', () => {
    expectTypeOf<TestSubject>().extract<ExtensionPack>().not.toBeNever()
  })

  it('should allow ExtensionPackList', () => {
    expectTypeOf<TestSubject>().extract<ExtensionPackList>().not.toBeNever()
  })
})
