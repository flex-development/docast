/**
 * @file Type Tests - SerializedDefinitionTitleMarker
 * @module docast/types/tests/unit-d/SerializedDefinitionTitleMarker
 */

import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../serialized-definition-title-marker.mts'

describe('unit-d:types/SerializedDefinitionTitleMarker', () => {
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
