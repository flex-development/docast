/**
 * @file Nodes - Html
 * @module docast/nodes/Html
 */

import type {
  Data,
  HtmlContent,
  HtmlValue,
  Parent
} from '@flex-development/docast'

/**
 * Info associated with HTML.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface HtmlData extends Data {}

/**
 * HTML in a markdown block or phrasing content.
 *
 * @example
 *  ```markdown
 *  Text <em>inline HTML</em> text.
 *  ```
 * @example
 *  ```markdown
 *  </em>
 *  ```
 * @example
 *  ```markdown
 *  <!-- comment -->
 *  ```
 * @example
 *  ```markdown
 *  <div>
 *    raw HTML
 *  </div>
 *  ```
 * @example
 *  ```markdown
 *  <!DOCTYPE html>
 *  ```
 * @example
 *  ```markdown
 *  <?example?>
 *  ```
 * @example
 *  ```markdown
 *  <![CDATA[raw text]]>
 *  ```
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface Html extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode HtmlContent}
   * @see {@linkcode HtmlValue}
   *
   * @override
   */
  children: [HtmlContent, ...HtmlContent[]]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode HtmlData}
   *
   * @override
   */
  data?: HtmlData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'html'
}

export type { Html as default, HtmlData }
