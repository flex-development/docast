/**
 * @file Type Tests - FragmentChildMap
 * @module docast-compiler-types/interfaces/tests/unit-d/FragmentChildMap
 */

import type { PhrasingContentMap } from '@flex-development/docast'
import type * as mark from '@flex-development/mark/tree'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../fragment-child-map.mts'

describe('unit-d:interfaces/FragmentChildMap', () => {
  it('should extend PhrasingContentMap', () => {
    expectTypeOf<TestSubject>().toExtend<PhrasingContentMap>()
  })

  it('should extend mark.FragmentChildMap', () => {
    expectTypeOf<TestSubject>().toExtend<mark.FragmentChildMap>()
  })
})
