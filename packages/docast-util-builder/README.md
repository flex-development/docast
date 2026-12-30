# docast-util-builder

[![github release](https://img.shields.io/github/v/release/flex-development/docast.svg?include_prereleases\&sort=date\&filter=docast-util-builder%40*)](https://github.com/flex-development/docast/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/docast-util-builder.svg)](https://npmjs.com/package/@flex-development/docast-util-builder)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/docast-util-builder.svg)](https://www.npmcharts.com/compare/@flex-development/docast-util-builder?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/docast-util-builder?cache)](https://bundlephobia.com/package/@flex-development/docast-util-builder)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/docast-util-builder)](https://packagephobia.now.sh/result?p=@flex-development/docast-util-builder)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/docast-util-builder)](https://bundlephobia.com/package/@flex-development/docast-util-builder)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/docast)](LICENSE.md)

[`docast`][docast] utility to build trees

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`u<T[, U]>(type[, builder])`][api-u]
- [Types](#types)
  - [`Builder<[T]>`][types-builder]
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This is a tiny, but useful, utility for building [`docast`][docast] nodes.

## When should I use this?

Use this package when you need to create [`docast`][docast] nodes.

If you need to build nodes for other ASTs, use [`unist-util-builder`][unist-util-builder] instead.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/docast-util-builder
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { u } from 'https://esm.sh/@flex-development/docast-util-builder'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { u } from 'https://esm.sh/@flex-development/docast-util-builder'
</script>
```

## Use

```ts
import type { Comment, CommentMarker, Summary } from '@flex-development/docast'
import { u } from '@flex-development/docast-util-builder'
import { nt } from '@flex-development/docast-util-symbol'
import { chars } from '@flex-development/docmark-util-symbol'
import type { Token } from '@flex-development/docmark-util-types'
import { ok } from 'devlop'

/**
 * Create a comment.
 *
 * @see {@linkcode Comment}
 * @see {@linkcode Token}
 *
 * @this {void}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {Comment}
 *  The new node
 */
function comment(this: void, token: Token): Comment {
  ok(token.kind, 'expected comment kind')

  return u(nt.comment, { // compiler will insert children into the tree later.
    children: [] as unknown as Comment['children'],
    kind: token.kind
  })
}

/**
 * Create a comment marker.
 *
 * @see {@linkcode CommentMarker}
 *
 * @this {void}
 *
 * @return {CommentMarker}
 *  The new node
 */
function commentMarker(this: void): CommentMarker {
  return u(nt.commentMarker, chars.empty)
}

/**
 * Create a comment summary.
 *
 * @see {@linkcode Summary}
 *
 * @this {void}
 *
 * @return {Summary}
 *  The new node
 */
function summary(this: void): Summary {
  return u(nt.summary, [])
}
```

## API

This package exports the identifier [`u`][api-u].\
The default export is `u`.

### `u<T[, U]>(type[, builder])`

Build a `docast` node using a child node array, properties object, or value.

If `builder` is omitted, a void node (a node with only a `type` field) will be created.

> 👉 **Note**: Literals with the value `undefined` must be created using a properties object, rather than a value.\
> Passing `undefined` will create a void node, as explained above.

#### Type Parameters

- `T` ([`Type<AnyNode>`][type])
  — the [docast node][any-node] type
- `U` ([`Match<AnyNode, T>`][match], optional)
  — the matched node
  - **default**: `Match<AnyNode, T>`

#### Parameters

- `type` (`T`)
  — the node type
- `builder` ([`Builder<T>`](#buildert) | `undefined`, optional)
  — the node children, properties, or value

#### Returns

(`U`) The new node

## Types

This package is fully typed with [TypeScript][].

### `Builder<[T]>`

Construct a union of `docast` node builders (`type`).

```ts
type Builder<T extends Type = Type<AnyNode>> = T extends Type<AnyNode>
  ? ub.Builder<Match<AnyNode, T>> extends infer B extends ub.AnyBuilder
    ? B extends ub.BuilderValue
      ? B
      : B extends readonly Node[]
        ? never
        : {
            [K in keyof B]: K extends 'children'
              ? B[K] extends infer U extends readonly Node[]
                ? [...U]
                : never
              : B[K]
          } extends infer H
            ? H | ('children' extends keyof H ? H['children'] : never)
            : never
    : never
  : never
```

## Project

### Version

docast-util-builder adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[api-u]: #ut-utype-builder

[any-node]: ../docast/src/types/any-node.mts

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[contributing]: ../../CONTRIBUTING.md

[docast]: ../docast/README.md

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[match]: https://github.com/flex-development/unist-util-types#matchn-check

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[type]: https://github.com/flex-development/unist-util-types#typet

[types-builder]: #buildert

[typescript]: https://www.typescriptlang.org

[unist-util-builder]: https://github.com/flex-development/unist-util-builder

[yarn]: https://yarnpkg.com
