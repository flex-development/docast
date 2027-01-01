/**
 * @file Content - footnoteDefinition
 * @module docast/content/footnoteDefinition
 */

import type {
  BlockContentMap,
  DefinitionContentMap,
  Whitespace
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where footnote definition
 * content is expected.
 *
 * To register custom nodes,
 * augment {@linkcode FootnoteDefinitionContentMap}.\
 * They will be added to this union automatically.
 */
type FootnoteDefinitionContent =
  FootnoteDefinitionContentMap[keyof FootnoteDefinitionContentMap]

/**
 * Registry of docast nodes that can occur
 * where {@linkcode FootnoteDefinitionContent} is expected.
 *
 * Footnote definition content represents the body
 * of a markdown footnote definition, following its label and colon.\
 * It may contain block content, definitions, and structural layout.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface FootnoteDefinitionContentMap {
 *      custom: CustomNode
 *    }
 *  }
 *
 * @see {@linkcode BlockContentMap}
 * @see {@linkcode DefinitionContentMap}
 *
 * @extends {BlockContentMap}
 * @extends {DefinitionContentMap}
 */
interface FootnoteDefinitionContentMap
  extends BlockContentMap, DefinitionContentMap {
  whitespace: Whitespace
}

export type { FootnoteDefinitionContent, FootnoteDefinitionContentMap }
