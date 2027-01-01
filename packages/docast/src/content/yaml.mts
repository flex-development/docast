/**
 * @file Content - yaml
 * @module docast/content/yaml
 */

import type {
  Break,
  CommentLinePrefix,
  Whitespace,
  YamlValue
} from '@flex-development/docast'

/**
 * Union of registered docast nodes that can occur where YAML content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode YamlContentMap}.\
 * They will be added to this union automatically.
 */
type YamlContent = YamlContentMap[keyof YamlContentMap]

/**
 * Registry of docast nodes that can occur where {@linkcode YamlContent}
 * is expected.
 *
 * YAML content represents the contents of a YAML frontmatter block,
 * excluding its enclosing fences.\
 * By default, YAML is represented using {@linkcode YamlValue} nodes
 * and separately represented layout.
 *
 * Extensions may register nodes representing parsed YAML syntax.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/docast' {
 *    interface YamlContentMap {
 *      custom: CustomNode
 *    }
 *  }
 */
interface YamlContentMap {
  break: Break
  commentLinePrefix: CommentLinePrefix
  whitespace: Whitespace
  yamlValue: YamlValue
}

export type { YamlContent, YamlContentMap }
