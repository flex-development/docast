/**
 * @file Type Tests - ResourceTitle
 * @module docast/nodes/tests/unit-d/ResourceTitle
 */

import type {
  Data,
  Parent,
  ResourceTitleContent,
  ResourceTitleMarker
} from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../resource-title.mts'

describe('unit-d:nodes/ResourceTitle', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.ResourceTitleData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [ResourceTitleMarker, ...ResourceTitleContent[], ResourceTitleMarker]]', () => {
    // Arrange
    type Expect = [
      ResourceTitleMarker,
      ...ResourceTitleContent[],
      ResourceTitleMarker
    ]

    // Expect
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('children').toEqualTypeOf<Expect>()
  })

  it('should match [data?: ResourceTitleData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "resourceTitle"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('type')
      .toEqualTypeOf<'resourceTitle'>()
  })

  describe('ResourceTitleData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
