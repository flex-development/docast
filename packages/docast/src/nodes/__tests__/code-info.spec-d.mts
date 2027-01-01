/**
 * @file Type Tests - CodeInfo
 * @module docast/nodes/tests/unit-d/CodeInfo
 */

import type { CodeInfoContent, Data, Parent } from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../code-info.mts'

describe('unit-d:nodes/CodeInfo', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.CodeInfoData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [CodeInfoContent, ...CodeInfoContent[]]]', () => {
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('children')
      .toEqualTypeOf<[CodeInfoContent, ...CodeInfoContent[]]>()
  })

  it('should match [data?: CodeInfoData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "codeInfo"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('type').toEqualTypeOf<'codeInfo'>()
  })

  describe('CodeInfoData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
