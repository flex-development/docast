/**
 * @file Content - frontmatter
 * @module docast/content/frontmatter
 */

import type { Yaml } from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where frontmatter content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode FrontmatterContentMap}.\
 * They will be added to this union automatically.
 */
type FrontmatterContent = FrontmatterContentMap[keyof FrontmatterContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode FrontmatterContent}
 * is expected.
 *
 * Frontmatter content represents structured metadata associated with the
 * documentation that follows it.\
 * By default, YAML frontmatter is supported by the content model.
 *
 * Additional frontmatter formats may be registered by extensions.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface FrontmatterContentMap {
 *      custom: CustomNode
 *    }
 *  }
 */
interface FrontmatterContentMap {
  yaml: Yaml
}

export type { FrontmatterContent, FrontmatterContentMap }
