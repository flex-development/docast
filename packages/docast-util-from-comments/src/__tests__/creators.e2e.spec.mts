/**
 * @file E2E Tests - creators
 * @module docast-util-from-comments/tests/e2e/creators
 */

import * as subjects from '@flex-development/docast-util-from-comments/creators'
import { describe, expect, it } from 'vitest'

describe('e2e:docast-util-from-comments/creators', () => {
  it('should expose public api', () => {
    expect(Object.keys(subjects)).toMatchSnapshot()
  })
})
