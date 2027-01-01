/**
 * @file Type Tests - FootnoteDefinition
 * @module docast/nodes/tests/unit-d/FootnoteDefinition
 */

import type {
  Data,
  Footnote,
  FootnoteDefinitionContent,
  Parent
} from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../footnote-definition.mts'

describe('unit-d:nodes/FootnoteDefinition', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.FootnoteDefinitionData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [Footnote, ...FootnoteDefinitionContent[]]]', () => {
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('children')
      .toEqualTypeOf<[Footnote, ...FootnoteDefinitionContent[]]>()
  })

  it('should match [data?: FootnoteDefinitionData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "footnoteDefinition"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('type')
      .toEqualTypeOf<'footnoteDefinition'>()
  })

  describe('FootnoteDefinitionData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
