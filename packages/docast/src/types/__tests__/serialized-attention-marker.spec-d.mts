/**
 * @file Type Tests - SerializedAttentionMarker
 * @module docast/types/tests/unit-d/SerializedAttentionMarker
 */

import type { AttentionMarkerMap } from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../serialized-attention-marker.mts'

describe('unit-d:types/SerializedAttentionMarker', () => {
  it('should equal AttentionMarkerMap[keyof AttentionMarkerMap]', () => {
    // Arrange
    type Expect = AttentionMarkerMap[keyof AttentionMarkerMap]

    // Expect
    expectTypeOf<TestSubject>().toEqualTypeOf<Expect>()
  })
})
