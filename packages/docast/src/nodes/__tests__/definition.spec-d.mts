/**
 * @file Type Tests - Definition
 * @module docast/nodes/tests/unit-d/Definition
 */

import type {
  BlockquotePrefix,
  Break,
  CommentLinePrefix,
  Data,
  DefinitionDestination,
  DefinitionLabel,
  DefinitionTitle,
  LinePrefix,
  LineSuffix,
  ListItemIndent,
  Parent,
  Whitespace
} from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../definition.mts'

describe('unit-d:nodes/Definition', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.DefinitionData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [DefinitionLabel, ...(BlockquotePrefix | Break | CommentLinePrefix | DefinitionDestination | DefinitionTitle | LinePrefix | LineSuffix | ListItemIndent | Whitespace)[]]]', () => {
    // Arrange
    type Expect = [
      DefinitionLabel,
      ...(
        | BlockquotePrefix
        | Break
        | CommentLinePrefix
        | DefinitionDestination
        | DefinitionTitle
        | LinePrefix
        | LineSuffix
        | ListItemIndent
        | Whitespace
      )[]
    ]

    // Expect
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('children').toEqualTypeOf<Expect>()
  })

  it('should match [data?: DefinitionData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "definition"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('type').toEqualTypeOf<'definition'>()
  })

  describe('DefinitionData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
