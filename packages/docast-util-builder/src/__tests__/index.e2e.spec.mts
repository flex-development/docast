/**
 * @file E2E Tests - api
 * @module docast-util-builder/tests/e2e/api
 */

import * as testSubject from '@flex-development/docast-util-builder'
import { describe, expect, it } from 'vitest'

describe('e2e:docast-util-builder', () => {
  it('should expose public api', () => {
    expect(Object.keys(testSubject)).toMatchSnapshot()
  })
})
