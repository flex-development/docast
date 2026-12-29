import type * as compiler from '@flex-development/docast-compiler-types'
import type { List } from '@flex-development/mark/core'
import type {} from '@flex-development/mark/tree'

declare module '@flex-development/mark/tree' {
  interface Config {
    /**
     * The list of node types that can contain line endings.
     *
     * @see {@linkcode compiler.Node}
     *
     * @override
     */
    canContainEols: compiler.Node['type'][]
  }

  interface ContextMap {
    /**
     * The event compilation context.
     *
     * @see {@linkcode compiler.CompileContext}
     */
    docast: compiler.CompileContext
  }

  interface Extension {
    /**
     * The list of node types that can contain line endings.
     *
     * @see {@linkcode List}
     * @see {@linkcode compiler.Node}
     */
    canContainEols?: List<compiler.Node['type']> | null | undefined
  }

  /**
   * Registry of `fragment` child nodes.
   *
   * @see {@linkcode compiler.FragmentChildMap}
   *
   * @extends {compiler.FragmentChildMap}
   */
  interface FragmentChildMap extends compiler.FragmentChildMap {}

  /**
   * Registry of nodes that can be created during event compilation.
   *
   * @see {@linkcode compiler.NodeMap}
   *
   * @extends {compiler.NodeMap}
   */
  interface NodeMap extends compiler.NodeMap {
    /**
     * A temporary node.
     *
     * @see {@linkcode compiler.Fragment}
     */
    fragment: compiler.Fragment
  }
}
