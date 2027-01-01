/**
 * @file Type Tests - AttentionMarkerMap
 * @module mark/parse/interfaces/tests/unit-d/AttentionMarkerMap
 */

import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../attention-marker-map.mts'

describe('unit-d:interfaces/AttentionMarkerMap', () => {
  it('should match [asterisk: "*"]', () => {
    expectTypeOf<TestSubject>().toHaveProperty('asterisk').toEqualTypeOf<'*'>()
  })

  it('should match [underscore: "_"]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('underscore')
      .toEqualTypeOf<'_'>()
  })
})
