/**
 * @file Type Tests - CodeMeta
 * @module docast/nodes/tests/unit-d/CodeMeta
 */

import type { CodeMetaContent, Data, Parent } from '@flex-development/docast'
import type { OptionalKeys, RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type * as TestSubject from '../code-meta.mts'

describe('unit-d:nodes/CodeMeta', () => {
  type Subject = TestSubject.default
  type SubjectData = TestSubject.CodeMetaData

  type Optional = OptionalKeys<Subject>
  type Required = RequiredKeys<Subject>

  it('should extend Parent', () => {
    expectTypeOf<Subject>().toExtend<Parent>()
  })

  it('should match [children: [CodeMetaContent, ...CodeMetaContent[]]]', () => {
    expectTypeOf<Required>().extract<'children'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('children')
      .toEqualTypeOf<[CodeMetaContent, ...CodeMetaContent[]]>()
  })

  it('should match [data?: CodeMetaData | undefined]', () => {
    expectTypeOf<Optional>().extract<'data'>().not.toBeNever()
    expectTypeOf<Subject>()
      .toHaveProperty('data')
      .toEqualTypeOf<SubjectData | undefined>()
  })

  it('should match [type: "codeMeta"]', () => {
    expectTypeOf<Required>().extract<'type'>().not.toBeNever()
    expectTypeOf<Subject>().toHaveProperty('type').toEqualTypeOf<'codeMeta'>()
  })

  describe('CodeMetaData', () => {
    it('should extend Data', () => {
      expectTypeOf<SubjectData>().toExtend<Data>()
    })
  })
})
