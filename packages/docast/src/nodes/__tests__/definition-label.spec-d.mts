/**
 * @file Type Tests - DefinitionLabel
 * @module docast/nodes/tests/unit-d/DefinitionLabel
 */

import type {
  Data,
  DefinitionLabelContent,
  Parent
} from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../definition-label.mts'

describe('unit-d:nodes/DefinitionLabel', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.DefinitionLabelData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [DefinitionLabelContent, ...DefinitionLabelContent[]]]', () => {
    // Arrange
    type Expect = [DefinitionLabelContent, ...DefinitionLabelContent[]]

    // Expect
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('children').toEqualTypeOf<Expect>()
  })

  it('should match [data?: DefinitionLabelData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "definitionLabel"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('type')
      .toEqualTypeOf<'definitionLabel'>()
  })

  describe('DefinitionLabelData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
