/**
 * @file Type Tests - DefinitionTitleMarker
 * @module docast/nodes/tests/unit-d/DefinitionTitleMarker
 */

import type {
  Data,
  Literal,
  SerializedDefinitionTitleMarker
} from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../definition-title-marker.mts'

describe('unit-d:nodes/DefinitionTitleMarker', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.DefinitionTitleMarkerData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Literal', () => {
    expectTypeOf<Subject>().toExtend<Literal>()
  })

  it('should match [data?: DefinitionTitleMarkerData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "definitionTitleMarker"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('type')
      .toEqualTypeOf<'definitionTitleMarker'>()
  })

  it('should match [value: SerializedDefinitionTitleMarker]', () => {
    expectTypeOf<Required>().extract<'value'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('value')
      .toEqualTypeOf<SerializedDefinitionTitleMarker>()
  })

  describe('DefinitionTitleMarkerData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
