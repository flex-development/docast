/**
 * @file Type Tests - DefinitionTitle
 * @module docast/nodes/tests/unit-d/DefinitionTitle
 */

import type {
  Data,
  DefinitionTitleContent,
  DefinitionTitleMarker,
  Parent
} from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../definition-title.mts'

describe('unit-d:nodes/DefinitionTitle', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.DefinitionTitleData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [DefinitionTitleMarker, ...DefinitionTitleContent[], DefinitionTitleMarker]]', () => {
    // Arrange
    type Expect = [
      DefinitionTitleMarker,
      ...DefinitionTitleContent[],
      DefinitionTitleMarker
    ]

    // Expect
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('children').toEqualTypeOf<Expect>()
  })

  it('should match [data?: DefinitionTitleData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "definitionTitle"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('type')
      .toEqualTypeOf<'definitionTitle'>()
  })

  describe('DefinitionTitleData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
