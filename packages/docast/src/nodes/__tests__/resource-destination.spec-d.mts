/**
 * @file Type Tests - ResourceDestination
 * @module docast/nodes/tests/unit-d/ResourceDestination
 */

import type {
  Data,
  DestinationMarker,
  Parent,
  ResourceDestinationContent
} from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../resource-destination.mts'

describe('unit-d:nodes/ResourceDestination', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.ResourceDestinationData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: ResourceDestinationContent[] | [DestinationMarker, ...ResourceDestinationContent[], DestinationMarker]]', () => {
    // Arrange
    type Expect =
      | ResourceDestinationContent[]
      | [
        DestinationMarker,
        ...ResourceDestinationContent[],
        DestinationMarker
      ]

    // Expect
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('children').toEqualTypeOf<Expect>()
  })

  it('should match [data?: ResourceDestinationData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "resourceDestination"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('type')
      .toEqualTypeOf<'resourceDestination'>()
  })

  describe('ResourceDestinationData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
