/**
 * @file E2E Tests - handles
 * @module docast-util-from-comments/tests/e2e/handles
 */

import * as subjects from '@flex-development/docast-util-from-comments/handles'
import { describe, expect, it } from 'vitest'

describe('e2e:docast-util-from-comments/handles', () => {
  it('should expose public api', () => {
    expect(Object.keys(subjects)).toMatchSnapshot()
  })
})
