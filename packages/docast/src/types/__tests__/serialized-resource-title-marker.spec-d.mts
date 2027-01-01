/**
 * @file Type Tests - SerializedResourceTitleMarker
 * @module docast/types/tests/unit-d/SerializedResourceTitleMarker
 */

import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../serialized-resource-title-marker.mts'

describe('unit-d:types/SerializedResourceTitleMarker', () => {
  it('should extract "\'"', () => {
    expectTypeOf<TestSubject>().extract<'\''>().not.toBeNever()
  })

  it('should extract """', () => {
    expectTypeOf<TestSubject>().extract<'"'>().not.toBeNever()
  })

  it('should extract "("', () => {
    expectTypeOf<TestSubject>().extract<'('>().not.toBeNever()
  })

  it('should extract ")"', () => {
    expectTypeOf<TestSubject>().extract<')'>().not.toBeNever()
  })
})
