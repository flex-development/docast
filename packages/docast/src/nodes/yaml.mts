/**
 * @file Nodes - Yaml
 * @module docast/nodes/Yaml
 */

import type {
  Data,
  Parent,
  YamlContent,
  YamlValue
} from '@flex-development/docast'

/**
 * Info associated with YAML frontmatter.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface YamlData extends Data {}

/**
 * YAML frontmatter.
 *
 * The opening and closing fences are implied by the node type.\
 * A line ending after the closing fence is represented outside the node.
 *
 * @example
 *  ```markdown
 *  ---
 *  title: Example
 *  ---
 *  ```
 * @example
 *  ```markdown
 *  ---
 *  ---
 *  ```
 * @example
 *  ```markdown
 *  ---
 *  items:
 *    - first
 *    - second
 *  ---
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface Yaml extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode YamlContent}
   * @see {@linkcode YamlValue}
   *
   * @override
   */
  children: [YamlContent, ...YamlContent[]]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode YamlData}
   *
   * @override
   */
  data?: YamlData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'yaml'
}

export type { Yaml as default, YamlData }
