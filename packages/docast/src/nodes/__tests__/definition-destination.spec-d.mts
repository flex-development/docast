/**
 * @file Type Tests - DefinitionDestination
 * @module docast/nodes/tests/unit-d/DefinitionDestination
 */

import type {
  Data,
  DefinitionDestinationContent,
  DestinationMarker,
  Parent
} from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../definition-destination.mts'

describe('unit-d:nodes/DefinitionDestination', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.DefinitionDestinationData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [DestinationMarker, ...DefinitionDestinationContent[], DestinationMarker] | DefinitionDestinationContent[]]', () => {
    // Arrange
    type Expect =
      | DefinitionDestinationContent[]
      | [
        DestinationMarker,
        ...DefinitionDestinationContent[],
        DestinationMarker
      ]

    // Expect
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('children')
      .toEqualTypeOf<Expect>()
  })

  it('should match [data?: DefinitionDestinationData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "definitionDestination"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('type')
      .toEqualTypeOf<'definitionDestination'>()
  })

  describe('DefinitionDestinationData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
