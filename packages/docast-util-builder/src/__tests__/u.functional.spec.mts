/**
 * @file Functional Tests - u
 * @module docast-util-builder/tests/functional/u
 */

import type { Root } from '@flex-development/docast'
import type { Builder } from '@flex-development/docast-util-builder'
import * as build from '@flex-development/unist-util-builder'
import type { Type } from '@flex-development/unist-util-types'
import { describe, expect, it, vi } from 'vitest'
import testSubject from '../u.mts'

vi.mock('@flex-development/unist-util-builder')

describe('functional:u', () => {
  it('should build node', () => {
    // Arrange
    const type: Type<Root> = 'root'
    const builder: Builder<typeof type> = []

    // Act
    testSubject(type, builder)

    // Expect
    expect(build.u).toHaveBeenCalledExactlyOnceWith(type, builder)
  })
})
