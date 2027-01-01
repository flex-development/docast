/**
 * @file Nodes - YamlValue
 * @module docast/nodes/YamlValue
 */

import type { Data, Literal } from '@flex-development/docast'

/**
 * Info associated with raw YAML content.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface YamlValueData extends Data {}

/**
 * Raw YAML content.
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface YamlValue extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode YamlValueData}
   *
   * @override
   */
  data?: YamlValueData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'yamlValue'

  /**
   * The serialized YAML content, without separately represented layout.
   *
   * @override
   */
  value: string
}

export type { YamlValue as default, YamlValueData }
