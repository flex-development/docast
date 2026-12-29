/**
 * @file Type Tests - ExtensionPackList
 * @module docast-compiler-types/types/tests/unit-d/ExtensionPackList
 */

import type { ExtensionPack } from '@flex-development/docast-compiler-types'
import type { List } from '@flex-development/mark/core'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../extension-pack-list.mts'

describe('unit-d:types/ExtensionPackList', () => {
  it('should equal List<ExtensionPack>', () => {
    expectTypeOf<TestSubject>().toEqualTypeOf<List<ExtensionPack>>()
  })
})
