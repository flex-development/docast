/**
 * @file Type Tests - Extension
 * @module docast-compiler-types/interfaces/tests/unit-d/Extension
 */

import type {
  Handle,
  Handles,
  Node,
  Postprocess,
  Preprocess,
  Transform
} from '@flex-development/docast-compiler-types'
import type { List } from '@flex-development/mark/core'
import type * as mark from '@flex-development/mark/tree'
import type { Nilable } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../extension.mts'

describe('unit-d:interfaces/Extension', () => {
  it('should extend mark.Extension', () => {
    expectTypeOf<TestSubject>().toExtend<mark.Extension>()
  })

  it('should match [afterEnter?: Handle | List<Handle> | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('afterEnter')
      .toEqualTypeOf<Nilable<Handle | List<Handle>>>()
  })

  it('should match [afterExit?: Handle | List<Handle> | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('afterExit')
      .toEqualTypeOf<Nilable<Handle | List<Handle>>>()
  })

  it('should match [beforeEnter?: Handle | List<Handle> | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('beforeEnter')
      .toEqualTypeOf<Nilable<Handle | List<Handle>>>()
  })

  it('should match [beforeExit?: Handle | List<Handle> | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('beforeExit')
      .toEqualTypeOf<Nilable<Handle | List<Handle>>>()
  })

  it('should match [canContainEols?: List<Node["type"]> | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('canContainEols')
      .toEqualTypeOf<Nilable<List<Node['type']>>>()
  })

  it('should match [enter?: Handles | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('enter')
      .toEqualTypeOf<Nilable<Handles>>()
  })

  it('should match [exit?: Handles | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('exit')
      .toEqualTypeOf<Nilable<Handles>>()
  })

  it('should match [postprocess?: Postprocess | List<Postprocess> | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('postprocess')
      .toEqualTypeOf<Nilable<Postprocess | List<Postprocess>>>()
  })

  it('should match [preprocess?: Preprocess | List<Preprocess> | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('preprocess')
      .toEqualTypeOf<Nilable<Preprocess | List<Preprocess>>>()
  })

  it('should match [transforms?: List<Transform> | Transform | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('transforms')
      .toEqualTypeOf<Nilable<List<Transform> | Transform>>()
  })
})
