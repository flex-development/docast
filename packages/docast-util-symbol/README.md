# docast-util-symbol

[![github release](https://img.shields.io/github/v/release/flex-development/docast.svg?include_prereleases\&sort=date\&filter=docast-util-symbol%40*)](https://github.com/flex-development/docast/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/docast-util-symbol.svg)](https://npmjs.com/package/@flex-development/docast-util-symbol)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/docast-util-symbol.svg)](https://www.npmcharts.com/compare/@flex-development/docast-util-symbol?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/docast-util-symbol?cache)](https://bundlephobia.com/package/@flex-development/docast-util-symbol)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/docast-util-symbol)](https://packagephobia.now.sh/result?p=@flex-development/docast-util-symbol)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/docast-util-symbol)](https://bundlephobia.com/package/@flex-development/docast-util-symbol)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/docast)](LICENSE.md)

[`docast`][docast] utility with symbols

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
- [Types](#types)
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This package exposes node types and other constants used throughout the [`docast`][docast] ecosystem.

## When should I use this?

This package is useful when creating your own [`docast`][docast] compilers, extensions, and utilities.

Use the shared symbols instead of defining your own constants for values used by the compilation protocol.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/docast-util-symbol
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { nt } from 'https://esm.sh/@flex-development/docast-util-symbol'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { nt } from 'https://esm.sh/@flex-development/docast-util-symbol'
</script>
```

## Use

```js
import { nt } from '@flex-development/docast-util-symbol'

console.log(nt.comment) // 'comment'
console.log(nt.commentOpener) // 'commentOpener'
```

## API

This package exports the identifier `nt` (also exported as `nodes`).\
There is no default export.

Each identifier is an object mapping strings to values.

See the [code](./src/) for the exposed data.

## Types

This package is fully typed with [TypeScript][].\
The exported dictionaries have readonly properties with literal value types.\
It exports no additional types.

## Project

### Version

docast-util-symbol adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[contributing]: ../../CONTRIBUTING.md

[docast]: ../../README.md

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[typescript]: https://www.typescriptlang.org

[yarn]: https://yarnpkg.com
