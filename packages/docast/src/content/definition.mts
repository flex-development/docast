/**
 * @file Content - definition
 * @module docast/content/definition
 */

import type { Definition, FootnoteDefinition } from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where definition content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode DefinitionContentMap}.\
 * They will be added to this union automatically.
 */
type DefinitionContent = DefinitionContentMap[keyof DefinitionContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode DefinitionContent}
 * is expected.
 *
 * Definition content consists of markdown constructs that associate labels with
 * resources or other content.\
 * These constructs can be referenced from elsewhere in the documentation.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface DefinitionContentMap {
 *      custom: CustomNode
 *    }
 *  }
 */
interface DefinitionContentMap {
  definition: Definition
  footnoteDefinition: FootnoteDefinition
}

export type { DefinitionContent, DefinitionContentMap }
