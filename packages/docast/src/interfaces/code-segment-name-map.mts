/**
 * @file Interfaces - CodeSegmentNameMap
 * @module docast/interfaces/CodeSegmentNameMap
 */

import type { CodeSegment } from '@flex-development/docast'

/**
 * Registry of source language AST or CST node types.
 *
 * Registered types identify source language constructs represented
 * by {@linkcode CodeSegment} nodes.
 *
 * This interface can be augmented to register custom node types.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface CodeSegmentNameMap {
 *      InterfaceDeclaration: 'InterfaceDeclaration'
 *    }
 *  }
 */
interface CodeSegmentNameMap {}

export type { CodeSegmentNameMap as default }
