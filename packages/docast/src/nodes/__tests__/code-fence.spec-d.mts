/**
 * @file Type Tests - CodeFence
 * @module docast/nodes/tests/unit-d/CodeFence
 */

import type {
  CodeFenceContent,
  CodeFenceSequence,
  Data,
  Parent
} from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../code-fence.mts'

describe('unit-d:nodes/CodeFence', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.CodeFenceData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [CodeFenceSequence, CodeFenceContent, ...CodeFenceContent[]] | [CodeFenceSequence]]', () => {
    // Arrange
    type Expect =
      | [CodeFenceSequence, CodeFenceContent, ...CodeFenceContent[]]
      | [CodeFenceSequence]

    // Expect
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('children').toEqualTypeOf<Expect>()
  })

  it('should match [data?: CodeFenceData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "codeFence"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('type').toEqualTypeOf<'codeFence'>()
  })

  describe('CodeFenceData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
