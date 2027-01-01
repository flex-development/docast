/**
 * @file Type Tests - SerializedListItemMarker
 * @module docast/types/tests/unit-d/SerializedListItemMarker
 */

import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../serialized-list-item-marker.mts'

describe('unit-d:types/SerializedListItemMarker', () => {
  it('should allow "*"', () => {
    expectTypeOf<TestSubject>().extract<'*'>().not.toBeNever()
  })

  it('should allow "+"', () => {
    expectTypeOf<TestSubject>().extract<'+'>().not.toBeNever()
  })

  it('should allow "-"', () => {
    expectTypeOf<TestSubject>().extract<'-'>().not.toBeNever()
  })

  it('should allow `${number}.`', () => {
    expectTypeOf<TestSubject>().extract<`${number}.`>().not.toBeNever()
  })

  it('should allow `${number})`', () => {
    expectTypeOf<TestSubject>().extract<`${number})`>().not.toBeNever()
  })
})
