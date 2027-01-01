# docast

[![github release](https://img.shields.io/github/v/release/flex-development/docast.svg?include_prereleases\&sort=date\&filter=docast%40*)](https://github.com/flex-development/docast/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/docast.svg)](https://npmjs.com/package/@flex-development/docast)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/docast.svg)](https://www.npmcharts.com/compare/@flex-development/docast?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/docast?cache)](https://bundlephobia.com/package/@flex-development/docast)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/docast)](https://packagephobia.now.sh/result?p=@flex-development/docast)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/docast)](https://bundlephobia.com/package/@flex-development/docast)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/docast)](LICENSE.md)

**Doc**umentation **A**bstract **S**yntax **T**ree.

---

**docast** is a specification for representing [comments][glossary-comment] as [syntax trees][unist-syntax-tree].

It implements the [**unist**][unist] spec.

## Contents

- [Introduction](#introduction)
  - [Where this specification fits](#where-this-specification-fits)
- [Integration](#integration)
- [Nodes (abstract)](#nodes-abstract)
  - [`Node`][nodes-node]
    - [`Data`][types-data]
  - [`Literal`][nodes-literal]
  - [`Parent`][nodes-parent]
    - [`AnyParent`][types-any-parent]
    - [`Child`][types-child]
- [Nodes](#nodes)
  - [`AttentionMarker`][nodes-attention-marker]
    - [`SerializedAttentionMarker`][types-serialized-attention-marker]
  - [`Autolink`][nodes-autolink]
  - [`Blockquote`][nodes-blockquote]
  - [`BlockquotePrefix`][nodes-blockquote-prefix]
  - [`Break`][nodes-break]
  - [`CharacterEscape`][nodes-character-escape]
  - [`CharacterEscapeValue`][nodes-character-escape-value]
  - [`CharacterReference`][nodes-character-reference]
  - [`CharacterReferenceMarker`][nodes-character-reference-marker]
    - [`SerializedCharacterReferenceMarker`][types-serialized-character-reference-marker]
  - [`CharacterReferenceValue`][nodes-character-reference-value]
  - [`Code`][nodes-code]
  - [`CodeFence`][nodes-code-fence]
  - [`CodeFenceSequence`][nodes-code-fence-sequence]
  - [`CodeInfo`][nodes-code-info]
  - [`CodeMeta`][nodes-code-meta]
  - [`CodeSegment`][nodes-code-segment]
    - [`CodeSegmentName`][types-code-segment-name]
  - [`CodeValue`][nodes-code-value]
  - [`Comment`][nodes-comment]
  - [`CommentCloser`][nodes-comment-closer]
  - [`CommentLinePrefix`][nodes-comment-line-prefix]
  - [`CommentMarker`][nodes-comment-marker]
    - [`CommentMarkers`][types-comment-markers]
    - [`SerializedCommentMarker`][types-serialized-comment-marker]
    - [`SerializedMarker`][types-serialized-marker]
  - [`CommentOpener`][nodes-comment-opener]
  - [`CommentPadding`][nodes-comment-padding]
  - [`Definition`][nodes-definition]
  - [`DefinitionDestination`][nodes-definition-destination]
  - [`DefinitionLabel`][nodes-definition-label]
  - [`DefinitionTitle`][nodes-definition-title]
  - [`DefinitionTitleMarker`][nodes-definition-title-marker]
    - [`SerializedDefinitionTitleMarker`][types-serialized-definition-title-marker]
  - [`DestinationMarker`][nodes-destination-marker]
  - [`Emphasis`][nodes-emphasis]
  - [`EscapeMarker`][nodes-escape-marker]
  - [`Footnote`][nodes-footnote]
  - [`FootnoteDefinition`][nodes-footnote-definition]
  - [`FootnoteReference`][nodes-footnote-reference]
  - [`Heading`][nodes-heading]
  - [`HeadingLine`][nodes-heading-line]
  - [`HeadingSequence`][nodes-heading-sequence]
  - [`HexEscape`][nodes-hex-escape]
  - [`HexEscapeValue`][nodes-hex-escape-value]
  - [`Html`][nodes-html]
  - [`HtmlValue`][nodes-html-value]
  - [`Identifier`][nodes-identifier]
  - [`Image`][nodes-image]
  - [`ImageReference`][nodes-image-reference]
  - [`InlineCode`][nodes-inline-code]
  - [`InlineCodePadding`][nodes-inline-code-padding]
  - [`InlineCodeSequence`][nodes-inline-code-sequence]
  - [`InlineCodeValue`][nodes-inline-code-value]
  - [`InlineTag`][nodes-inline-tag]
  - [`Label`][nodes-label]
  - [`LinePrefix`][nodes-line-prefix]
  - [`LineSuffix`][nodes-line-suffix]
  - [`Link`][nodes-link]
  - [`LinkReference`][nodes-link-reference]
  - [`List`][nodes-list]
  - [`ListItem`][nodes-list-item]
  - [`ListItemIndent`][nodes-list-item-indent]
  - [`ListItemMarker`][nodes-list-item-marker]
    - [`SerializedListItemMarker`][types-serialized-list-item-marker]
  - [`ListItemPrefix`][nodes-list-item-prefix]
  - [`Namepath`][nodes-namepath]
  - [`NamepathConnector`][nodes-namepath-connector]
    - [`SerializedNamepathConnector`][types-serialized-namepath-connector]
  - [`NulEscape`][nodes-nul-escape]
  - [`NulEscapeValue`][nodes-nul-escape-value]
  - [`Paragraph`][nodes-paragraph]
  - [`Reference`][nodes-reference]
  - [`Resource`][nodes-resource]
  - [`ResourceDestination`][nodes-resource-destination]
  - [`ResourceTitle`][nodes-resource-title]
  - [`ResourceTitleMarker`][nodes-resource-title-marker]
    - [`SerializedResourceTitleMarker`][types-serialized-resource-title-marker]
  - [`Root`][nodes-root]
  - [`Strong`][nodes-strong]
  - [`StrongSequence`][nodes-strong-sequence]
  - [`Summary`][nodes-summary]
  - [`Tag`][nodes-tag]
  - [`TagName`][nodes-tag-name]
    - [`SerializedTagName`][types-serialized-tag-name]
  - [`Text`][nodes-text]
  - [`ThematicBreak`][nodes-thematic-break]
  - [`ThematicBreakSequence`][nodes-thematic-break-sequence]
  - [`TypeExpressionValue`][nodes-type-expression-value]
  - [`TypeMetadata`][nodes-type-metadata]
  - [`UnicodeEscape`][nodes-unicode-escape]
  - [`UnicodeEscapeValue`][nodes-unicode-escape-value]
  - [`Whitespace`][nodes-whitespace]
  - [`Yaml`][nodes-yaml]
  - [`YamlValue`][nodes-yaml-value]
  - [`AnyNode`][nodes-any-node]
- [Content model][content-model]
  - [`Content`][content-content]
  - [`AutolinkContent`][content-autolink]
  - [`BlockContent`][content-block]
  - [`BlockquoteContent`][content-blockquote]
  - [`CodeContent`][content-code]
  - [`CodeFenceContent`][content-code-fence]
  - [`CodeInfoContent`][content-code-info]
  - [`CodeMetaContent`][content-code-meta]
  - [`CommentContent`][content-comment]
    - [`FreeformCommentContent`][types-freeform-comment-content]
  - [`DefinitionContent`][content-definition]
  - [`DefinitionDestinationContent`][content-definition-destination]
  - [`DefinitionLabelContent`][content-definition-label]
  - [`DefinitionTitleContent`][content-definition-title]
  - [`FootnoteContent`][content-footnote]
  - [`FootnoteDefinitionContent`][content-footnote-definition]
  - [`FrontmatterContent`][content-frontmatter]
  - [`HeadingContent`][content-heading]
  - [`HeadingLineContent`][content-heading-line]
  - [`HtmlContent`][content-html]
  - [`InlineCodeContent`][content-inline-code]
  - [`InlineTagContent`][content-inline-tag]
  - [`LabelContent`][content-label]
  - [`ListContent`][content-list]
  - [`ListItemContent`][content-list-item]
  - [`PhrasingContent`][content-phrasing]
  - [`ReferenceContent`][content-reference]
  - [`ResourceContent`][content-resource]
  - [`ResourceDestinationContent`][content-resource-destination]
  - [`ResourceTitleContent`][content-resource-title]
  - [`RootContent`][content-root]
  - [`StringContent`][content-string]
  - [`SummaryContent`][content-summary]
  - [`TagContent`][content-tag]
    - [`UntypedTagContent`][types-untyped-tag-content]
  - [`ThematicBreakContent`][content-thematic-break]
  - [`TypeExpression`][content-type-expression]
  - [`TypeMetadataContent`][content-type-metadata]
  - [`YamlContent`][content-yaml]
  - [`DocastNode`][types-docast-node]
- [Glossary](#glossary)
- [List of utilities](#list-of-utilities)
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## Introduction

This document defines a format for representing [comments][glossary-comment] as [syntax trees][unist-syntax-tree].\
Development of docast started in October 2022.\
This specification is written in a [TypeScript][]-like grammar.

### Where this specification fits

docast extends [unist][], a format for syntax trees, to benefit from its [ecosystem of utilities][unist-utilities].

docast borrows from [mdast][], a specification for representing markdown.\
Unlike mdast, docast represents markdown constructs alongside the syntax and structural layout used to write them.\
This includes markers, delimiters, whitespace, line endings, and other syntax that may not be represented in a semantic
markdown syntax tree.

This allows utilities to operate on both the structure of documentation and the syntax used to express it.

docast relates to [JavaScript][] and [TypeScript][] in that both languages support docblock comments.\
docast is **language-agnostic**, however, and can be used with any source language that supports comments.

docast relates to [JSDoc][], [TSDoc][], and [typedoc][] in that these tools parse docblock comments.
These tools also define or recognize sets of tags with established semantics.
If developers already have a set of tags they're using,
they must spend additional time configuring those tags for their chosen tool.
docast, however, **does not enforce any tag semantics** — the user does.
Tag specifications can be left to an [ESLint][] rule, or a setting akin to [`jsdoc/check-tag-names`][check-tag-names]
or [`jsdoc.structuredTags`][structuredtags].

## Integration

[TypeScript][] users can integrate `docast` type definitions into their project by installing the package:

```sh
yarn add @flex-development/docast
```

## Nodes (abstract)

### `Node`

```ts
interface Node extends unist.Node {
  data?: Data | undefined
  position?: unist.Position | undefined
}
```

**Node** ([**unist.Node**][unist-node]) is a syntactic unit in docast syntax trees.

#### `Data`

```ts
interface Data extends unist.Data {}
```

**Data** ([**unist.Data**][unist-data]) is a space for utilities and plugins to store custom data.\
Neither unist nor docast specifies its contents.

The `Data` interface, as well as node-specific data interfaces, can be augmented to register custom fields:

```ts
declare module '@flex-development/docast' {
  interface Data {
    id?: number | undefined
  }
}
```

### `Literal`

```ts
interface Literal extends Node {
  value: bigint | boolean | number | string | null | undefined
}
```

**Literal** is an abstract interface in docast containing a scalar value.

### `Parent`

```ts
interface Parent extends Node {
  children: Node[]
}
```

**Parent** ([**unist.Parent**][unist-parent]) is an abstract interface in docast
containing other nodes (said to be [*children*][unist-child]).

Concrete parent interfaces define which nodes may occur as children, including the order and cardinality of those
children, where applicable.\
Their children may consist of [docast content][content-model] as well as nodes whose positions are established by the
interfaces themselves.

#### `AnyParent`

```ts
type AnyParent = Parents<Root>
```

Union of [*parents*][unist-parent] that are [*inclusive descendants*][unist-descendant] of [**root**][nodes-root].

#### `Child`

```ts
type Child = Children<AnyParent>[number]
```

Union of [*child*][unist-child] nodes that can occur in docast.

## Nodes

### `AttentionMarker`

```ts
interface AttentionMarker extends Literal {
  data?: AttentionMarkerData | undefined
  type: 'attentionMarker'
  value: SerializedAttentionMarker
}
```

**AttentionMarker** ([**Literal**][nodes-literal]) represents an opening or closing markdown attention marker.

**AttentionMarker** can be used in [**emphasis**][nodes-emphasis]
and [**strong sequence**][nodes-strong-sequence] nodes.

#### `SerializedAttentionMarker`

```ts
type SerializedAttentionMarker = '*' | '_'
```

Union of registered serialized attention markers.

By default, the value is one of `*` or `_`.

The `AttentionMarkerMap` can be augmented to register custom markers:

```ts
declare module '@flex-development/docast' {
  interface AttentionMarkerMap {
    dot: '.'
  }
}
```

### `Autolink`

```ts
interface Autolink extends Parent {
  children: [AutolinkContent]
  data?: AutolinkData | undefined
  type: 'autolink'
}
```

**Autolink** ([**Parent**][nodes-parent]) represents a markdown autolink.

An autolink is an absolute URI or an email address enclosed by angle brackets (`<` and `>`).

The enclosing markers are implied by the node type.

**Autolink** can be used where [**phrasing**][content-phrasing] content is expected.\
Its content model is [**autolink**][content-autolink] content.

### `Blockquote`

```ts
interface Blockquote extends Parent {
  children: BlockquoteContent[]
  data?: BlockquoteData | undefined
  type: 'blockquote'
}
```

**Blockquote** ([**Parent**][nodes-parent]) represents a markdown blockquote.

Explicit blockquote prefixes are retained.

**Blockquote** can be used where [**block**][content-block] content is expected.\
Its content model is [**blockquote**][content-blockquote] content.

### `BlockquotePrefix`

```ts
interface BlockquotePrefix extends Parent {
  children: [] | [Whitespace]
  data?: BlockquotePrefixData | undefined
  type: 'blockquotePrefix'
}
```

**BlockquotePrefix** ([**Parent**][nodes-parent]) represents a markdown blockquote line prefix.

A blockquote line prefix contains a marker (`>`) and may include whitespace.

The blockquote marker is implied by the node type.\
Optional padding following the marker is represented by a whitespace child.\
Leading indentation before the marker is handled separately.

**BlockquotePrefix** can be used where [**block**][content-block] and [**phrasing**][content-phrasing] content
is expected, as well as in other content models that register it.\
It can also be used directly in [**definition**][nodes-definition] nodes.

### `Break`

```ts
interface Break extends Literal {
  blank?: boolean | null | undefined
  data?: BreakData | undefined
  hard?: boolean | null | undefined
  type: 'break'
  value: string
}
```

**Break** ([**Literal**][nodes-literal]) represents a line break.

A break may be a soft line break, a blank line ending, or a hard line break.\
Its value retains the original line ending and, for an explicit hard break,
the source spelling of the hard break marker.

The optional `blank` and `hard` fields identify blank line endings and hard line breaks, respectively.

**Break** can be used where [**block**][content-block] and [**phrasing**][content-phrasing] content is expected,
as well as in other content models that register it.\
It can also be used directly in [**definition**][nodes-definition] nodes.

### `CharacterEscape`

```ts
interface CharacterEscape extends Parent {
  children: [CharacterEscapeValue]
  data?: CharacterEscapeData | undefined
  type: 'characterEscape'
}
```

**CharacterEscape** ([**Parent**][nodes-parent]) represents a character escape sequence.

The leading backslash is implied by the node type.\
The child represents the escaped character.

**CharacterEscape** can be used where [**string**][content-string] content is expected.\
It can also be used directly in [**hex escape**][nodes-hex-escape] and [**unicode escape**][nodes-unicode-escape] nodes.

### `CharacterEscapeValue`

```ts
interface CharacterEscapeValue extends Literal {
  data?: CharacterEscapeValueData | undefined
  type: 'characterEscapeValue'
  value: string
}
```

**CharacterEscapeValue** ([**Literal**][nodes-literal]) represents a character escape sequence value.

**CharacterEscapeValue** can be used in [**character escape**][nodes-character-escape] nodes.

### `CharacterReference`

```ts
interface CharacterReference extends Parent {
  children: [CharacterReferenceValue] | [CharacterReferenceMarker, CharacterReferenceValue]
  data?: CharacterReferenceData | undefined
  type: 'characterReference'
}
```

**CharacterReference** ([**Parent**][nodes-parent]) represents a named or numeric markdown character reference.

Numeric references include a numeric prefix child followed by a value child;
named references contain only a value child.

All character references begin with an ampersand (`&`) and end with a semicolon (`;`).\
The markers are implied by the node type.

**CharacterReference** can be used where [**string**][content-string] content is expected.

### `CharacterReferenceMarker`

```ts
interface CharacterReferenceMarker extends Literal {
  data?: CharacterReferenceMarkerData | undefined
  type: 'characterReferenceMarker'
  value: SerializedCharacterReferenceMarker
}
```

**CharacterReferenceMarker** ([**Literal**][nodes-literal])
represents the numeric prefix of a markdown character reference.

The ampersand and terminating semicolon are implied by the enclosing character reference.\
A named character reference has no numeric prefix.

**CharacterReferenceMarker** can be used in [**character reference**][nodes-character-reference] nodes.

#### `SerializedCharacterReferenceMarker`

```ts
type SerializedCharacterReferenceMarker = '#' | '#x' | '#X'
```

The serialized form of a [**character reference marker**][nodes-character-reference-marker].\
Its value is one of `#`, `#x`, or `#X`.

### `CharacterReferenceValue`

```ts
interface CharacterReferenceValue extends Literal {
  data?: CharacterReferenceValueData | undefined
  type: 'characterReferenceValue'
  value: string
}
```

**CharacterReferenceValue** ([**Literal**][nodes-literal]) represents the value of a character reference.

The value represents a named character reference, a decimal character reference, or a hexadecimal character reference.

The original spelling, including case and leading zeros, is retained rather than decoding it to a character.

**CharacterReferenceValue** can be used in [**character reference**][nodes-character-reference] nodes.

### `Code`

```ts
interface Code extends Parent {
  children: [CodeFence, ...CodeContent[], CodeFence] | [CodeFence, ...CodeContent[]] | CodeContent[]
  data?: CodeData | undefined
  type: 'code'
}
```

**Code** ([**Parent**][nodes-parent]) represents a fenced or indented markdown code block.

A fenced block retains its opening fence, code content, and closing fence when present.\
An indented block has no code fence.\
Code content is not parsed as markdown phrasing content.

**Code** can be used where [**block**][content-block] content is expected.\
Its content model is [**code**][content-code] content.

### `CodeFence`

```ts
interface CodeFence extends Parent {
  children: [CodeFenceSequence, CodeFenceContent, ...CodeFenceContent[]] | [CodeFenceSequence]
  data?: CodeFenceData | undefined
  type: 'codeFence'
}
```

**CodeFence** ([**Parent**][nodes-parent]) represents an opening or closing fence of a fenced code block.

An opening fence may include an info string and a meta string.\
A closing fence has no info or meta string.\
Whitespace after the sequence and between strings is retained.\
Indentation preceding the fence is represented separately.

**CodeFence** can be used in [**code**][nodes-code] nodes.\
Its content model is [**code fence**][content-code-fence] content.

### `CodeFenceSequence`

```ts
interface CodeFenceSequence extends Literal {
  data?: CodeFenceSequenceData | undefined
  type: 'codeFenceSequence'
  value: string
}
```

**CodeFenceSequence** ([**Literal**][nodes-literal]) represents a sequence of three or more backticks or tildes
used to delimit a fenced code block.

Opening and closing sequences need not have the same length.

**CodeFenceSequence** can be used in [**code fence**][nodes-code-fence] nodes.

### `CodeInfo`

```ts
interface CodeInfo extends Parent {
  children: [CodeInfoContent, ...CodeInfoContent[]]
  data?: CodeInfoData | undefined
  type: 'codeInfo'
}
```

**CodeInfo** ([**Parent**][nodes-parent]) represents the info string of an opening fenced code block.

Unlike a normalized language name, its children retain the source spelling, including character escapes and references.\
Whitespace separating the info string from the fence or meta string is represented outside the node.

**CodeInfo** can be used where [**code fence**][content-code-fence] content is expected.\
Its content model is [**code info**][content-code-info] content.

### `CodeMeta`

```ts
interface CodeMeta extends Parent {
  children: [CodeMetaContent, ...CodeMetaContent[]]
  data?: CodeMetaData | undefined
  type: 'codeMeta'
}
```

**CodeMeta** ([**Parent**][nodes-parent]) represents the meta string of an opening fenced code block,
following the info string.

The children retain the original spelling of the meta string, including internal whitespace.\
Separating whitespace is represented outside the node.

**CodeMeta** can be used where [**code fence**][content-code-fence] content is expected.\
Its content model is [**code meta**][content-code-meta] content.

### `CodeSegment`

```ts
interface CodeSegment extends Parent {
  children: [CodeSegment | Comment, ...(CodeSegment | Comment)[]]
  data?: CodeSegmentData | undefined
  name?: (CodeSegmentName extends never ? string : CodeSegmentName) | undefined
  type: 'codeSegment'
}
```

**CodeSegment** ([**Parent**][nodes-parent]) is an abstract representation of a source language AST (or CST) node that a
[`Comment`][nodes-comment] documents.

The optional `name` field identifies the source language node type.\
If no names have been registered, any string is permitted.

**CodeSegment** can be used where [**root**][content-root] content is expected.\
It can also be used directly in [**code segment**][nodes-code-segment] nodes.

#### `CodeSegmentName`

```ts
type CodeSegmentName = CodeSegmentNameMap[keyof CodeSegmentNameMap]
```

Union of registered source language AST or CST node types.

When developing source language parsers compatible with docast,
the `CodeSegmentNameMap` should be augmented (and exported! \:wink:) to register custom node types:

```ts
declare module '@flex-development/docast' {
  interface CodeSegmentNameMap {
    arrayType: ArrayType['type']
    assertionPredicate: AssertionPredicate['type']
    bigint: BigIntLiteral['type']
    boolean: BooleanLiteral['type']
    conditionalType: ConditionalType['type']
    constructorType: ConstructorType['type']
    functionType: FunctionType['type']
    genericType: GenericType['type']
    identifier: Identifier['type']
    inferType: InferType['type']
    intersectionType: IntersectionType['type']
    nonNullableType: NonNullableType['type']
    null: NullLiteral['type']
    nullableType: NullableType['type']
    number: NumberLiteral['type']
    objectLiteralType: ObjectLiteralType['type']
    optionalType: OptionalType['type']
    parenthesizedType: ParenthesizedType['type']
    propertyAccessType: PropertyAccessType['type']
    string: StringLiteral['type']
    super: Super['type']
    templateLiteral: TemplateLiteral['type']
    this: This['type']
    tupleType: TupleType['type']
    typeOperation: TypeOperation['type']
    typePredicate: TypePredicate['type']
    typeSymbol: TypeSymbol['type']
    undefined: UndefinedLiteral['type']
    unionType: UnionType['type']
    variadicType: VariadicType['type']
  }
}
```

### `CodeValue`

```ts
interface CodeValue extends Literal {
  data?: CodeValueData | undefined
  type: 'codeValue'
  value: string
}
```

**CodeValue** ([**Literal**][nodes-literal]) represents a verbatim fragment of the content of a fenced or indented
code block.

Markdown phrasing syntax is not interpreted within this value.\
Structural indentation and line breaks are represented by their own nodes.

**CodeValue** can be used where [**code**][content-code] content is expected.

### `Comment`

```ts
interface Comment extends Parent {
  children:
    | [open: CommentOpener, ...content: CommentContent[]]
    | [open: CommentOpener, ...content: CommentContent[], close: CommentCloser]
  data?: CommentData | undefined
  kind: CommentKind
  type: 'comment'
}

interface CommentData extends Data {
  indented?: boolean | null | undefined
  info?: boolean | null | undefined
}
```

**Comment** ([**Parent**][nodes-parent]) represents a [comment][wiki-comment] in source content.

The `kind` field identifies the comment kind.\
The optional `data.indented` and `data.info` fields indicate whether indented syntax was detected
and whether the surrounding source language identified the comment as a documentation comment, respectively.

**Comment** can be used where [**html**][content-html] and [**root**][content-root] content is expected.\
It can also be used directly in [**code segment**][nodes-code-segment] nodes.\
Its content model is [**comment**][content-comment] content.

### `CommentCloser`

```ts
interface CommentCloser extends Parent {
  children: CommentMarkers
  data?: CommentCloserData | undefined
  type: 'commentCloser'
}
```

**CommentCloser** ([**Parent**][nodes-parent]) represents the closing syntax of a [**comment**][nodes-comment].

It consists of one or more [**comment marker**][nodes-comment-marker] nodes.

**CommentCloser** can be used as the final child of [**comment**][nodes-comment] nodes.

### `CommentLinePrefix`

```ts
interface CommentLinePrefix extends Parent {
  children:
    | CommentMarkers
    | [...markers: CommentMarkers, right: CommentPadding]
    | [left: CommentPadding, ...markers: CommentMarkers]
    | [left: CommentPadding, ...markers: CommentMarkers, right: CommentPadding]
  data?: CommentLinePrefixData | undefined
  type: 'commentLinePrefix'
}
```

**CommentLinePrefix** ([**Parent**][nodes-parent]) represents syntax
preceding the content of a line within a [**comment**][nodes-comment].

It consists of one or more [**comment marker**][nodes-comment-marker] nodes,
optionally surrounded by [**comment padding**][nodes-comment-padding].

**CommentLinePrefix** can be used where [**block**][content-block] and [**phrasing**][content-phrasing] content
is expected, as well as in other content models that register it.\
It can also be used directly in [**definition**][nodes-definition] nodes.

### `CommentMarker`

```ts
interface CommentMarker extends Literal {
  data?: CommentMarkerData | undefined
  type: 'commentMarker'
  value: SerializedCommentMarker extends never ? SerializedMarker : SerializedCommentMarker
}
```

**CommentMarker** ([**Literal**][nodes-literal]) represents a marker in comment syntax.

Its value is the serialized marker.

**CommentMarker** can be used in [**comment opener**][nodes-comment-opener],
[**comment closer**][nodes-comment-closer], and [**comment line prefix**][nodes-comment-line-prefix] nodes.

#### `CommentMarkers`

```ts
type CommentMarkers = [marker: CommentMarker, ...markers: CommentMarker[]]
```

A list of [`CommentMarker`][nodes-comment-marker] [*child*][unist-child] nodes.

At least one child is required.

#### `SerializedCommentMarker`

```ts
type SerializedCommentMarker = CommentMarkerMap[keyof CommentMarkerMap]
```

Union of registered serialized comment markers.

When developing compilers and utilities compatible with docast,
the `CommentMarkerMap` should be augmented (and exported! \:wink:) to register custom comment markers:

```ts
declare module '@flex-development/docast' {
  interface CommentMarkerMap {
    sass: '*' | '/' | ' '
  }
}
```

#### `SerializedMarker`

```ts
type SerializedMarker = string
```

Any serialized marker.

### `CommentOpener`

```ts
interface CommentOpener extends Parent {
  children: CommentMarkers
  data?: CommentOpenerData | undefined
  type: 'commentOpener'
}
```

**CommentOpener** ([**Parent**][nodes-parent]) represents the opening syntax of a [**comment**][nodes-comment].

It consists of one or more [**comment marker**][nodes-comment-marker] nodes.

**CommentOpener** can be used as the first child of [**comment**][nodes-comment] nodes.

### `CommentPadding`

```ts
interface CommentPadding extends Literal {
  data?: CommentPaddingData | undefined
  type: 'commentPadding'
  value: string
}
```

**CommentPadding** ([**Literal**][nodes-literal]) represents
padding within a [**comment line prefix**][nodes-comment-line-prefix].

The node's `value` is the serialized padding string.

**CommentPadding** can be used where [**comment**][content-comment] content is expected.\
It can also be used directly in [**comment line prefix**][nodes-comment-line-prefix] nodes.

### `Definition`

```ts
interface Definition extends Parent {
  children: [
    DefinitionLabel,
    ...(
      | BlockquotePrefix
      | Break
      | CommentLinePrefix
      | DefinitionDestination
      | DefinitionTitle
      | LinePrefix
      | LineSuffix
      | ListItemIndent
      | Whitespace
    )[]
  ]
  data?: DefinitionData | undefined
  type: 'definition'
}
```

**Definition** ([**Parent**][nodes-parent]) represents a markdown link reference definition.

A link reference definition has a label and destination, and may have a title.\
Whitespace and line endings between these components are retained.

The colon after the label is implied.

The first child is a [**definition label**][nodes-definition-label].\
Subsequent children retain the destination, optional title, and intervening layout.

**Definition** can be used where [**definition**][content-definition] content is expected.

### `DefinitionDestination`

```ts
interface DefinitionDestination extends Parent {
  children:
    | [DestinationMarker, ...DefinitionDestinationContent[], DestinationMarker]
    | DefinitionDestinationContent[]
  data?: DefinitionDestinationData | undefined
  type: 'definitionDestination'
}
```

**DefinitionDestination** ([**Parent**][nodes-parent]) represents the destination
of a markdown link reference definition.

A literal destination is enclosed by angle brackets (`<` and `>`) and may contain whitespace or be empty.\
A raw destination has no enclosing markers.\
Children retain the unnormalized destination, including character escapes and references.

**DefinitionDestination** can be used in [**definition**][nodes-definition] nodes.\
Its content model is [**definition destination**][content-definition-destination] content.

### `DefinitionLabel`

```ts
interface DefinitionLabel extends Parent {
  children: [DefinitionLabelContent, ...DefinitionLabelContent[]]
  data?: DefinitionLabelData | undefined
  type: 'definitionLabel'
}
```

**DefinitionLabel** ([**Parent**][nodes-parent]) represents the label of a markdown link reference definition.

The enclosing square brackets are implied.\
Children preserve the original source spelling, rather than a normalized reference identifier.

**DefinitionLabel** can be used in [**definition**][nodes-definition] nodes.\
Its content model is [**definition label**][content-definition-label] content.

### `DefinitionTitle`

```ts
interface DefinitionTitle extends Parent {
  children: [DefinitionTitleMarker, ...DefinitionTitleContent[], DefinitionTitleMarker]
  data?: DefinitionTitleData | undefined
  type: 'definitionTitle'
}
```

**DefinitionTitle** ([**Parent**][nodes-parent]) represents the optional title of a markdown link reference definition.

The delimiters and source spelling of the title are retained.\
Empty titles are permitted.

**DefinitionTitle** can be used in [**definition**][nodes-definition] nodes.\
Its content model is [**definition title**][content-definition-title] content.

### `DefinitionTitleMarker`

```ts
interface DefinitionTitleMarker extends Literal {
  data?: DefinitionTitleMarkerData | undefined
  type: 'definitionTitleMarker'
  value: SerializedDefinitionTitleMarker
}
```

**DefinitionTitleMarker** ([**Literal**][nodes-literal]) represents an opening or closing marker of a
markdown link reference definition title.

Titles may be delimited by single quotes, double quotes, or parentheses.\
An opening parenthesis pairs with a closing parenthesis.

**DefinitionTitleMarker** can be used in [**definition title**][nodes-definition-title] nodes.

#### `SerializedDefinitionTitleMarker`

```ts
type SerializedDefinitionTitleMarker = '\'' | '"' | '(' | ')'
```

The serialized form of a [**definition title marker**][nodes-definition-title-marker].\
Its value is one of `'`, `"`, `(`, or `)`.

### `DestinationMarker`

```ts
interface DestinationMarker extends Node {
  data?: DestinationMarkerData | undefined
  type: 'destinationMarker'
}
```

**DestinationMarker** ([**Node**][nodes-node]) represents an opening or closing destination marker.

An opening destination marker is `<`; a closing marker is `>`.\
The position within the parent node implies the exact character.

**DestinationMarker** can be used in [**definition destination**][nodes-definition-destination]
and [**resource destination**][nodes-resource-destination] nodes.

### `Emphasis`

```ts
interface Emphasis extends Parent {
  children: [AttentionMarker, ...PhrasingContent[], AttentionMarker]
  data?: EmphasisData | undefined
  type: 'emphasis'
}
```

**Emphasis** ([**Parent**][nodes-parent]) represents markdown emphasis.

The opening and closing delimiter sequences are retained.\
The children between them are phrasing content.

**Emphasis** can be used where [**phrasing**][content-phrasing] content is expected.\
Its content model is [**phrasing**][content-phrasing] content.

### `EscapeMarker`

```ts
interface EscapeMarker extends Node {
  data?: EscapeMarkerData | undefined
  type: 'escapeMarker'
}
```

**EscapeMarker** ([**Node**][nodes-node]) represents an escape sequence marker.

**EscapeMarker** can be used in [**nul escape**][nodes-nul-escape] nodes.

### `Footnote`

```ts
interface Footnote extends Parent {
  children: [FootnoteContent, ...FootnoteContent[]]
  data?: FootnoteData | undefined
  type: 'footnote'
}
```

**Footnote** ([**Parent**][nodes-parent]) represents the label of a markdown footnote definition or reference.

The enclosing square brackets and leading caret are implied.\
Children retain the source spelling of the label without normalizing the identifier.

**Footnote** can be used in [**footnote definition**][nodes-footnote-definition]
and [**footnote reference**][nodes-footnote-reference] nodes.\
Its content model is [**footnote**][content-footnote] content.

### `FootnoteDefinition`

```ts
interface FootnoteDefinition extends Parent {
  children: [Footnote, ...FootnoteDefinitionContent[]]
  data?: FootnoteDefinitionData | undefined
  type: 'footnoteDefinition'
}
```

**FootnoteDefinition** ([**Parent**][nodes-parent]) represents a markdown footnote definition.

The colon after the footnote label is implied.\
Children represent the body of the definition and its source layout, including continued lines.

**FootnoteDefinition** can be used where [**definition**][content-definition] content is expected.\
Its content model is [**footnote definition**][content-footnote-definition] content.

### `FootnoteReference`

```ts
interface FootnoteReference extends Parent {
  children: [Footnote]
  data?: FootnoteReferenceData | undefined
  type: 'footnoteReference'
}
```

**FootnoteReference** ([**Parent**][nodes-parent]) represents a markdown footnote reference.

The footnote label identifies the associated footnote definition.\
Its original spelling is retained.

**FootnoteReference** can be used where [**phrasing**][content-phrasing] content is expected.

### `Heading`

```ts
interface Heading extends Parent {
  children:
    | [HeadingSequence, ...HeadingContent[], HeadingSequence, Whitespace]
    | [HeadingSequence, ...HeadingContent[], HeadingSequence]
    | [HeadingSequence, ...HeadingContent[]]
    | [...HeadingContent[], HeadingLine]
  data?: HeadingData | undefined
  type: 'heading'
}
```

**Heading** ([**Parent**][nodes-parent]) represents an ATX or setext markdown heading.

An ATX heading begins with a heading sequence and may have a closing sequence.\
A setext heading ends with a heading line.\
The depth and syntax style are derivable from these children.

**Heading** can be used where [**block**][content-block] content is expected.\
Its content model is [**heading**][content-heading] content.

### `HeadingLine`

```ts
interface HeadingLine extends Parent {
  children: [HeadingSequence, ...HeadingLineContent[]]
  data?: HeadingLineData | undefined
  type: 'headingLine'
}
```

**HeadingLine** ([**Parent**][nodes-parent]) represents the underline of a markdown setext heading.

An equals-sign sequence denotes a first-level heading; a hyphen sequence denotes a second-level heading.\
Trailing whitespace is retained. Indentation preceding the sequence is represented separately.

The trailing layout is represented by [**line suffix**][nodes-line-suffix] nodes.

**HeadingLine** can be used in [**heading**][nodes-heading] nodes.\
Its content model is [**heading line**][content-heading-line] content.

### `HeadingSequence`

```ts
interface HeadingSequence extends Literal {
  data?: HeadingSequenceData | undefined
  type: 'headingSequence'
  value: string
}
```

**HeadingSequence** ([**Literal**][nodes-literal]) represents a delimiter sequence of a markdown heading.

ATX headings use number signs.\
Setext headings use equals signs or hyphens in their underline.\
The exact number of characters is retained, including optional ATX closing sequences.

**HeadingSequence** can be used in [**heading**][nodes-heading]
and [**heading line**][nodes-heading-line] nodes.

### `HexEscape`

```ts
interface HexEscape extends Parent {
  children: [CharacterEscape, HexEscapeValue] | [CharacterEscape]
  data?: HexEscapeData | undefined
  malformed?: boolean | null | undefined
  type: 'hexEscape'
}
```

**HexEscape** ([**Parent**][nodes-parent]) represents a hexadecimal escape sequence.

The optional `malformed` field indicates whether the escape sequence is malformed.

**HexEscape** can be used where [**string**][content-string] content is expected.

### `HexEscapeValue`

```ts
interface HexEscapeValue extends Literal {
  data?: HexEscapeValueData | undefined
  malformed?: boolean | null | undefined
  type: 'hexEscapeValue'
  value: string
}
```

**HexEscapeValue** ([**Literal**][nodes-literal]) represents a hexadecimal escape sequence value.

The optional `malformed` field indicates whether the escape sequence value is malformed.

**HexEscapeValue** can be used in [**hex escape**][nodes-hex-escape] nodes.

### `Html`

```ts
interface Html extends Parent {
  children: [HtmlContent, ...HtmlContent[]]
  data?: HtmlData | undefined
  type: 'html'
}
```

**Html** ([**Parent**][nodes-parent]) represents HTML in a markdown block or phrasing content.

**Html** can be used where [**block**][content-block] and [**phrasing**][content-phrasing] content is expected.\
Its content model is [**html**][content-html] content.

### `HtmlValue`

```ts
interface HtmlValue extends Literal {
  data?: HtmlValueData | undefined
  type: 'htmlValue'
  value: string
}
```

**HtmlValue** ([**Literal**][nodes-literal]) represents a verbatim fragment of HTML content.

**HtmlValue** can be used where [**html**][content-html] content is expected.

### `Identifier`

```ts
interface Identifier extends Node {
  data?: IdentifierData | undefined
  name: string
  type: 'identifier'
}
```

**Identifier** ([**Node**][nodes-node]) represents an identifier.

Its `name` field contains the identifier text.\
It cannot contain any children — it is a [*leaf*][unist-leaf].

**Identifier** can be used where [**inline tag**][content-inline-tag] content is expected.\
It can also be used directly in [**namepath**][nodes-namepath] and [**tag name**][nodes-tag-name] nodes.

### `Image`

```ts
interface Image extends Parent {
  children: [Label, Resource]
  data?: ImageData | undefined
  type: 'image'
}
```

**Image** ([**Parent**][nodes-parent]) represents a markdown image with an explicit resource.

The opening exclamation mark (`!`) is implied by the node type.

**Image** can be used where [**phrasing**][content-phrasing] content is expected.

### `ImageReference`

```ts
interface ImageReference extends Parent {
  children: [Label] | [Label, Reference]
  data?: ImageReferenceData | undefined
  type: 'imageReference'
}
```

**ImageReference** ([**Parent**][nodes-parent]) represents a markdown image associated with a link reference definition.

The opening exclamation mark (`!`) is implied by the node type.

An image reference may be `collapsed`, `full`, or `shortcut`.\
Shortcut references do not contain an explicit reference.

**ImageReference** can be used where [**phrasing**][content-phrasing] content is expected.

### `InlineCode`

```ts
interface InlineCode extends Parent {
  children: [InlineCodeSequence, ...InlineCodeContent[], InlineCodeSequence]
  data?: InlineCodeData | undefined
  type: 'inlineCode'
}
```

**InlineCode** ([**Parent**][nodes-parent]) represents a markdown code span.

The opening and closing sequences, optional padding, and unnormalized content are retained.

**InlineCode** can be used where [**phrasing**][content-phrasing] content is expected.\
Its content model is [**inline code**][content-inline-code] content.

### `InlineCodePadding`

```ts
interface InlineCodePadding extends Literal {
  data?: InlineCodePaddingData | undefined
  type: 'inlineCodePadding'
  value: string
}
```

**InlineCodePadding** ([**Literal**][nodes-literal]) represents padding within a markdown code span.

Padding adjacent to the opening or closing sequence can be removed when computing the semantic code value,
but its original spelling is retained in the syntax tree.

**InlineCodePadding** can be used where [**inline code**][content-inline-code] content is expected.

### `InlineCodeSequence`

```ts
interface InlineCodeSequence extends Literal {
  data?: InlineCodeSequenceData | undefined
  type: 'inlineCodeSequence'
  value: string
}
```

**InlineCodeSequence** ([**Literal**][nodes-literal]) represents the opening or closing delimiter
of a markdown code span.

The number of backticks may vary between spans, but paired sequences within one span have the same length.

**InlineCodeSequence** can be used in [**inline code**][nodes-inline-code] nodes.

### `InlineCodeValue`

```ts
interface InlineCodeValue extends Literal {
  data?: InlineCodeValueData | undefined
  type: 'inlineCodeValue'
  value: string
}
```

**InlineCodeValue** ([**Literal**][nodes-literal]) represents a verbatim fragment of a markdown code span.

Character escapes, character references, and phrasing constructs are not interpreted within the value.\
Original whitespace is not normalized.

**InlineCodeValue** can be used where [**inline code**][content-inline-code] content is expected.

### `InlineTag`

```ts
interface InlineTag extends Parent {
  children: [name: TagName, ...InlineTagContent[]]
  data?: InlineTagData | undefined
  type: 'inlineTag'
}
```

**InlineTag** ([**Parent**][nodes-parent]) represents inline metadata.

Inline tags are denoted by wrapping a [`TagName`][nodes-tag-name] and any [*tag content*][glossary-tag-content]
in curly braces (`{` and `}`).

**InlineTag** can be used where [**phrasing**][content-phrasing] content is expected.\
Its content model is [**inline tag**][content-inline-tag] content.

### `Label`

```ts
interface Label extends Parent {
  children: LabelContent[]
  data?: LabelData | undefined
  type: 'label'
}
```

**Label** ([**Parent**][nodes-parent]) represents a link or image label.

Label content is enclosed by square brackets (`[` and `]`).\
The brackets are implied by the node type.

A label may be empty, span multiple lines, or contain other phrasing content.

**Label** can be used in [**image**][nodes-image], [**image reference**][nodes-image-reference],
[**link**][nodes-link], and [**link reference**][nodes-link-reference] nodes.\
Its content model is [**label**][content-label] content.

### `LinePrefix`

```ts
interface LinePrefix extends Literal {
  data?: LinePrefixData | undefined
  type: 'linePrefix'
  value: string
}
```

**LinePrefix** ([**Literal**][nodes-literal]) represents a line prefix.

It represents structural indentation preceding the content of a line, where the surrounding construct permits it.

The node's `value` is the serialized line prefix.

**LinePrefix** can be used where [**block**][content-block] and [**phrasing**][content-phrasing] content is expected,
as well as in other content models that register it.\
It can also be used directly in [**definition**][nodes-definition] nodes.

### `LineSuffix`

```ts
interface LineSuffix extends Literal {
  data?: LineSuffixData | undefined
  type: 'lineSuffix'
  value: string
}
```

**LineSuffix** ([**Literal**][nodes-literal]) represents a line suffix.

It represents trailing whitespace retained separately from the content of a line.\
Explicit hard break markers are represented by [**break**][nodes-break] nodes.

The node's `value` is the serialized line suffix.

**LineSuffix** can be used where [**block**][content-block], [**definition label**][content-definition-label],
[**definition title**][content-definition-title], [**heading line**][content-heading-line],
[**phrasing**][content-phrasing], [**reference**][content-reference], [**resource**][content-resource] and
[**resource title**][content-resource-title] content is expected.\
It can also be used directly in [**definition**][nodes-definition] nodes.

### `Link`

```ts
interface Link extends Parent {
  children: [Label, Resource]
  data?: LinkData | undefined
  type: 'link'
}
```

**Link** ([**Parent**][nodes-parent]) represents a markdown link with an explicit resource.

**Link** can be used where [**phrasing**][content-phrasing] content is expected.

### `LinkReference`

```ts
interface LinkReference extends Parent {
  children: [Label] | [Label, Reference]
  data?: LinkReferenceData | undefined
  type: 'linkReference'
}
```

**LinkReference** ([**Parent**][nodes-parent]) represents a markdown link associated with a link reference definition.

A link reference may be `collapsed`, `full`, or `shortcut`.\
Shortcut references do not contain an explicit reference.

**LinkReference** can be used where [**phrasing**][content-phrasing] content is expected.

### `List`

```ts
interface List extends Parent {
  children: [ListItem, ...ListContent[]]
  data?: ListData | undefined
  spread?: boolean | null | undefined
  type: 'list'
}
```

**List** ([**Parent**][nodes-parent]) represents an ordered or unordered markdown list.

Individual item markers retain their ordering style and item numbers.\
Blank lines and other layout between items are retained as children.\
The initial counter is derivable from the first ordered item marker.

The optional `spread` field indicates whether one or more items are separated by a blank line.

**List** can be used where [**block**][content-block] content is expected.\
Its content model is [**list**][content-list] content.

### `ListItem`

```ts
interface ListItem extends Parent {
  children: [ListItemPrefix, ...ListItemContent[]]
  data?: ListItemData | undefined
  spread?: boolean | null | undefined
  type: 'listItem'
}
```

**ListItem** ([**Parent**][nodes-parent]) represents an item in a markdown list.

The first child is the list item prefix.\
Remaining children represent the item body and its layout.

The optional `spread` field indicates whether the item contains blocks separated by a blank line.

**ListItem** can be used where [**list**][content-list] content is expected.\
Its content model is [**list item**][content-list-item] content.

### `ListItemIndent`

```ts
interface ListItemIndent extends Literal {
  data?: ListItemIndentData | undefined
  type: 'listItemIndent'
  value: string
}
```

**ListItemIndent** ([**Literal**][nodes-literal]) represents the indentation used to continue the content of a markdown
list item on a subsequent line.

The value retains the original whitespace, rather than its expanded column width.

**ListItemIndent** can be used where [**block**][content-block] and [**phrasing**][content-phrasing] content
is expected, as well as in other content models that register it.\
It can also be used directly in [**definition**][nodes-definition] nodes.

### `ListItemMarker`

```ts
interface ListItemMarker extends Literal {
  data?: ListItemMarkerData | undefined
  type: 'listItemMarker'
  value: SerializedListItemMarker
}
```

**ListItemMarker** ([**Literal**][nodes-literal]) represents the marker of a markdown list item.

Unordered markers are asterisks, plus signs, or hyphens.\
Ordered markers contain the original decimal digits followed by a period or closing parenthesis.\
Leading zeros are preserved.

**ListItemMarker** can be used in [**list item prefix**][nodes-list-item-prefix] nodes.

#### `SerializedListItemMarker`

```ts
type SerializedListItemMarker = '*' | '+' | '-' | `${number}.` | `${number})`
```

The serialized form of a [**list item marker**][nodes-list-item-marker].\
Its value is an unordered marker (`*`, `+`, or `-`), or the original spelling of an ordered marker ending in `.` or `)`.

### `ListItemPrefix`

```ts
interface ListItemPrefix extends Parent {
  children: [ListItemMarker, ...Whitespace[]]
  data?: ListItemPrefixData | undefined
  type: 'listItemPrefix'
}
```

**ListItemPrefix** ([**Parent**][nodes-parent]) represents the beginning of a markdown list item, including the marker
and any following padding that is part of the prefix.

Indentation preceding the marker is represented separately.

**ListItemPrefix** can be used in [**list item**][nodes-list-item] nodes.

### `Namepath`

```ts
interface Namepath extends Parent {
  children: [identifier: Identifier, ...(Identifier | NamepathConnector)[]]
  data?: NamepathData | undefined
  type: 'namepath'
}

interface NamepathData extends Data {
  optional?: boolean | null | undefined
}
```

**Namepath** ([**Parent**][nodes-parent]) represents a source language namepath.

A namepath consists of one or more [**identifier**][nodes-identifier] nodes
separated by [**namepath connectors**][nodes-namepath-connector].

The optional `data.optional` field indicates whether the namepath was marked as optional.

**Namepath** can be used in [**tag**][nodes-tag] nodes.

### `NamepathConnector`

```ts
interface NamepathConnector extends Literal {
  data?: NamepathConnectorData | undefined
  type: 'namepathConnector'
  value: SerializedNamepathConnector
}
```

**NamepathConnector** ([**Literal**][nodes-literal]) represents a connector between [**identifier**][nodes-identifier]
nodes in a [**namepath**][nodes-namepath].

It cannot contain any children — it is a [*leaf*][unist-leaf].

**NamepathConnector** can be used in [**namepath**][nodes-namepath] nodes.

#### `SerializedNamepathConnector`

```ts
type SerializedNamepathConnector = '#' | '.' | '~'
```

The serialized form of a [**namepath connector**][nodes-namepath-connector].\
Its value is one of `#`, `.`, or `~`.

### `NulEscape`

```ts
interface NulEscape extends Parent {
  children: [EscapeMarker, NulEscapeValue]
  data?: NulEscapeData | undefined
  type: 'nulEscape'
}
```

**NulEscape** ([**Parent**][nodes-parent]) represents a nul escape sequence.

**NulEscape** can be used where [**string**][content-string] content is expected.

### `NulEscapeValue`

```ts
interface NulEscapeValue extends Literal {
  data?: NulEscapeValueData | undefined
  type: 'nulEscapeValue'
  value: '0'
}
```

**NulEscapeValue** ([**Literal**][nodes-literal]) represents a nul escape sequence value.

**NulEscapeValue** can be used in [**nul escape**][nodes-nul-escape] nodes.

### `Paragraph`

```ts
interface Paragraph extends Parent {
  children: [PhrasingContent, ...PhrasingContent[]]
  data?: ParagraphData | undefined
  type: 'paragraph'
}
```

**Paragraph** ([**Parent**][nodes-parent]) represents a markdown paragraph.

**Paragraph** can be used where [**block**][content-block] content is expected.\
Its content model is [**phrasing**][content-phrasing] content.

### `Reference`

```ts
interface Reference extends Parent {
  children: ReferenceContent[]
  data?: ReferenceData | undefined
  type: 'reference'
}
```

**Reference** ([**Parent**][nodes-parent]) represents an explicit reference to a link reference definition.

Reference content is enclosed by square brackets (`[` and `]`).\
The brackets are implied by the node type.

A full reference explicitly identifies a definition.\
A collapsed reference contains no content, indicating that the associated label identifies the definition.

**Reference** can be used in [**image reference**][nodes-image-reference] and
[**link reference**][nodes-link-reference] nodes.\
Its content model is [**reference**][content-reference] content.

### `Resource`

```ts
interface Resource extends Parent {
  children: ResourceContent[]
  data?: ResourceData | undefined
  type: 'resource'
}
```

**Resource** ([**Parent**][nodes-parent]) represents an explicit link or image resource.

Resource content is enclosed by parentheses (`(` and `)`).\
The parentheses are implied by the node type.

A resource may contain a destination, an optional title, and whitespace.\
A resource may also be empty.

**Resource** can be used in [**image**][nodes-image] and [**link**][nodes-link] nodes.\
Its content model is [**resource**][content-resource] content.

### `ResourceDestination`

```ts
interface ResourceDestination extends Parent {
  children: [DestinationMarker, ...ResourceDestinationContent[], DestinationMarker] | ResourceDestinationContent[]
  data?: ResourceDestinationData | undefined
  type: 'resourceDestination'
}
```

**ResourceDestination** ([**Parent**][nodes-parent]) represents the destination of a link or image resource.

A resource destination may be raw or literal.

A literal destination is enclosed by angle brackets (`<` and `>`) and may contain whitespace or be empty.\
A raw destination has no enclosing markers.

**ResourceDestination** can be used where [**resource**][content-resource] content is expected.\
Its content model is [**resource destination**][content-resource-destination] content.

### `ResourceTitle`

```ts
interface ResourceTitle extends Parent {
  children: [ResourceTitleMarker, ...ResourceTitleContent[], ResourceTitleMarker]
  data?: ResourceTitleData | undefined
  type: 'resourceTitle'
}
```

**ResourceTitle** ([**Parent**][nodes-parent]) represents the title of a link or image resource.

A resource title is enclosed by double quotes (`"`), single quotes (`'`), or parentheses (`(` and `)`).

A resource title may be empty or span multiple lines.

**ResourceTitle** can be used where [**resource**][content-resource] content is expected.\
Its content model is [**resource title**][content-resource-title] content.

### `ResourceTitleMarker`

```ts
interface ResourceTitleMarker extends Literal {
  data?: ResourceTitleMarkerData | undefined
  type: 'resourceTitleMarker'
  value: SerializedResourceTitleMarker
}
```

**ResourceTitleMarker** ([**Literal**][nodes-literal]) represents an opening or closing resource title marker.

A resource title marker is a double quote (`"`), single quote (`'`), left parenthesis (`(`), or right parenthesis (`)`).

**ResourceTitleMarker** can be used in [**resource title**][nodes-resource-title] nodes.

#### `SerializedResourceTitleMarker`

```ts
type SerializedResourceTitleMarker = '\'' | '"' | '(' | ')'
```

The serialized form of a [**resource title marker**][nodes-resource-title-marker].\
Its value is one of `'`, `"`, `(`, or `)`.

### `Root`

```ts
interface Root extends Parent {
  children: RootContent[]
  data?: RootData | undefined
  type: 'root'
}
```

**Root** ([**Parent**][nodes-parent]) represents a documentation fragment or an entire documented file.

A documented file, also known as a documentation root, is any source file containing comments.\
In docast, all comments are considered documentation, with `info` comments being comments identified as documentation
by the surrounding source language.\
Parser extensions and other tools can be used to differentiate between `info` comments and their counterpart,
petty comments.

**Root** can be used as the [*root*][unist-root] of a [*tree*][unist-tree], never as a [*child*][unist-child].\
It can contain [**code segment**][nodes-code-segment] and [**comment**][nodes-comment] nodes.\
Its content model is [**root**][content-root] content.

### `Strong`

```ts
interface Strong extends Parent {
  children: [StrongSequence, ...PhrasingContent[], StrongSequence]
  data?: StrongData | undefined
  type: 'strong'
}
```

**Strong** ([**Parent**][nodes-parent]) represents markdown strong emphasis.

The opening and closing delimiter sequences are retained.\
The children between them are phrasing content.

**Strong** can be used where [**phrasing**][content-phrasing] content is expected.\
Its content model is [**phrasing**][content-phrasing] content.

### `StrongSequence`

```ts
interface StrongSequence extends Parent {
  children: [AttentionMarker, AttentionMarker]
  data?: StrongSequenceData | undefined
  type: 'strongSequence'
}
```

**StrongSequence** ([**Parent**][nodes-parent]) represents a delimiter of markdown strong emphasis.

By default, the sequence consists of two asterisks or two underscores.\
The opening and closing sequences use the same character.

**StrongSequence** can be used in [**strong**][nodes-strong] nodes.

### `Summary`

```ts
interface Summary extends Parent {
  children: SummaryContent[]
  data?: SummaryData | undefined
  type: 'summary'
}
```

**Summary** ([**Parent**][nodes-parent]) represents the introductory content of a [**comment**][nodes-comment].\
A summary may contain or follow optional frontmatter, and precedes subsequent documentation metadata, such as tags.

**Summary** can be used in [**comment**][nodes-comment] nodes.\
Its content model is [**summary**][content-summary] content.

### `Tag`

```ts
interface Tag extends Parent {
  children:
    | [name: TagName, ...UntypedTagContent[]]
    | [name: TagName, Namepath | TypeMetadata, ...UntypedTagContent[]]
    | [
      name: TagName,
      type: TypeMetadata,
      namepath: Namepath,
      ...UntypedTagContent[]
    ]
    | [
      name: TagName,
      whitespace: Whitespace,
      Namepath | TypeMetadata,
      ...UntypedTagContent[]
    ]
    | [
      name: TagName,
      whitespace: Whitespace,
      type: TypeMetadata,
      namepath: Namepath,
      ...UntypedTagContent[]
    ]
    | [
      name: TagName,
      TypeMetadata,
      whitespace: Whitespace,
      namepath: Namepath,
      ...UntypedTagContent[]
    ]
    | [
      name: TagName,
      whitespace: Whitespace,
      type: TypeMetadata,
      whitespace: Whitespace,
      namepath: Namepath,
      ...UntypedTagContent[]
    ]
  data?: TagData | undefined
  type: 'tag'
}
```

**Tag** ([**Parent**][nodes-parent]) represents top-level metadata.

Tags should be the only element on their line, except in cases where special meaning is assigned to succeeding text.
All text following the [tag name][nodes-tag-name], up until the start of the next tag name or a comment closer, is
considered to be [*tag content*][glossary-tag-content].

**Tag** can be used in [**comment**][nodes-comment] nodes.
Its content model is [**tag**][content-tag] content.

### `TagName`

```ts
interface TagName extends Parent {
  children: [identifier: Identifier]
  data?: TagNameData | undefined
  type: 'tagName'
}
```

**TagName** ([**Parent**][nodes-parent]) represents a tag name.

A tag name consists of an at-sign (`@`) followed by an [**identifier**][nodes-identifier].\
The at-sign is implied by the node type.

Outside an inline tag, an at-sign may be immediately preceded by any character
besides a backslash (`\`) and left curly brace (`{`).
Inside an inline tag, the tag name must immediately follow the opening left curly brace (e.g. `{@linkcode Parent}`).

**TagName** can be used in [**tag**][nodes-tag] and [**inline tag**][nodes-inline-tag] nodes.

#### `SerializedTagName`

```ts
type SerializedTagName<Identifier extends string = string> = `@${Identifier}`
```

The serialized form of a [**tag name**][nodes-tag-name].

### `Text`

```ts
interface Text extends Literal {
  data?: TextData | undefined
  type: 'text'
  value: string
}
```

**Text** ([**Literal**][nodes-literal]) represents markdown text.

**Text** can be used where [**phrasing**][content-phrasing] content is expected,
as well as in other content models that register it.

### `ThematicBreak`

```ts
interface ThematicBreak extends Parent {
  children: [ThematicBreakSequence, ...ThematicBreakContent[]]
  data?: ThematicBreakData | undefined
  type: 'thematicBreak'
}
```

**ThematicBreak** ([**Parent**][nodes-parent]) represents a markdown thematic break.

It contains at least three matching asterisks, hyphens, or underscores, optionally separated by whitespace.\
Its children preserve the marker runs and intervening whitespace.

**ThematicBreak** can be used where [**block**][content-block] content is expected.\
Its content model is [**thematic break**][content-thematic-break] content.

### `ThematicBreakSequence`

```ts
interface ThematicBreakSequence extends Literal {
  data?: ThematicBreakSequenceData | undefined
  type: 'thematicBreakSequence'
  value: string
}
```

**ThematicBreakSequence** ([**Literal**][nodes-literal]) represents a contiguous sequence
of asterisks, hyphens, or underscores in a markdown thematic break.

Whitespace between sequences is represented separately by the enclosing thematic break.

**ThematicBreakSequence** can be used where [**thematic break**][content-thematic-break] content is expected.

### `TypeExpressionValue`

```ts
interface TypeExpressionValue extends Literal {
  data?: TypeExpressionValueData | undefined
  type: 'typeExpressionValue'
  value: string
}
```

**TypeExpressionValue** ([**Literal**][nodes-literal]) represents a verbatim fragment of an unparsed type expression.

Structural layout is represented separately.

**TypeExpressionValue** can be used where [**type metadata**][content-type-metadata] content is expected.

### `TypeMetadata`

```ts
interface TypeMetadata extends Parent {
  children: [TypeMetadataContent, ...TypeMetadataContent[]]
  data?: TypeMetadataData | undefined
  type: 'typeMetadata'
}
```

**TypeMetadata** ([**Parent**][nodes-parent]) represents an inline type expression (e.g. `{number}`).

Its children retain the type expression and its structural layout, excluding its enclosing markers.\
An unparsed expression may be represented by [**type expression value**][nodes-type-expression-value] nodes;
extensions may register parsed type expression nodes.

**TypeMetadata** can be used in [**tag**][nodes-tag] nodes.\
Its content model is [**type metadata**][content-type-metadata] content.

### `UnicodeEscape`

```ts
interface UnicodeEscape extends Parent {
  children: [CharacterEscape, UnicodeEscapeValue] | [CharacterEscape]
  data?: UnicodeEscapeData | undefined
  malformed?: boolean | null | undefined
  type: 'unicodeEscape'
}
```

**UnicodeEscape** ([**Parent**][nodes-parent]) represents a unicode escape sequence.

The optional `malformed` field indicates whether the escape sequence is malformed.

**UnicodeEscape** can be used where [**string**][content-string] content is expected.

### `UnicodeEscapeValue`

```ts
interface UnicodeEscapeValue extends Literal {
  data?: UnicodeEscapeValueData | undefined
  malformed?: boolean | null | undefined
  type: 'unicodeEscapeValue'
  value: string
}
```

**UnicodeEscapeValue** ([**Literal**][nodes-literal]) represents a unicode escape sequence value.

The optional `malformed` field indicates whether the escape sequence value is malformed.

**UnicodeEscapeValue** can be used in [**unicode escape**][nodes-unicode-escape] nodes.

### `Whitespace`

```ts
interface Whitespace extends Literal {
  data?: WhitespaceData | undefined
  type: 'whitespace'
  value: string
}
```

**Whitespace** ([**Literal**][nodes-literal]) represents arbitrary whitespace.

**Whitespace** can be used where [**phrasing**][content-phrasing] content is expected,
as well as in other content models that register it.\
It can also be used directly in [**blockquote prefix**][nodes-blockquote-prefix], [**definition**][nodes-definition],
[**heading**][nodes-heading], [**list item prefix**][nodes-list-item-prefix] and [**tag**][nodes-tag] nodes.

### `Yaml`

```ts
interface Yaml extends Parent {
  children: [YamlContent, ...YamlContent[]]
  data?: YamlData | undefined
  type: 'yaml'
}
```

**Yaml** ([**Parent**][nodes-parent]) represents YAML frontmatter.

The opening and closing fences are implied by the node type.\
A line ending after the closing fence is represented outside the node.

**Yaml** can be used where [**frontmatter**][content-frontmatter] content is expected.\
Its content model is [**yaml**][content-yaml] content.

### `YamlValue`

```ts
interface YamlValue extends Literal {
  data?: YamlValueData | undefined
  type: 'yamlValue'
  value: string
}
```

**YamlValue** ([**Literal**][nodes-literal]) represents raw YAML content.

**YamlValue** can be used where [**yaml**][content-yaml] content is expected.

### `AnyNode`

```ts
type AnyNode = InclusiveDescendant<Root>
```

Union of nodes that can occur in docast: the [*inclusive descendants*][unist-descendant] of [**root**][nodes-root].

## Content model

> \:point\_right: **Note**: Type definitions in the snippets
> below represent the default registered content for each content model.

### `Content`

```ts
type Content =
  | AutolinkContent
  | BlockContent
  | BlockquoteContent
  | CodeContent
  | CodeFenceContent
  | CodeInfoContent
  | CodeMetaContent
  | CommentContent
  | DefinitionContent
  | DefinitionDestinationContent
  | DefinitionLabelContent
  | DefinitionTitleContent
  | FootnoteContent
  | FootnoteDefinitionContent
  | FrontmatterContent
  | HeadingContent
  | HeadingLineContent
  | HtmlContent
  | InlineCodeContent
  | InlineTagContent
  | LabelContent
  | ListContent
  | ListItemContent
  | PhrasingContent
  | ReferenceContent
  | ResourceContent
  | ResourceDestinationContent
  | ResourceTitleContent
  | RootContent
  | StringContent
  | SummaryContent
  | TagContent
  | ThematicBreakContent
  | TypeExpression
  | TypeMetadataContent
  | YamlContent
```

Nodes are grouped by content type, if applicable.\
Most nodes in docast fall into one or more categories of `Content`.

Not all nodes belong to a content category.\
Some nodes occur exclusively in positions established by the interfaces of their respective parents.

Each content union is defined by an associated registry (a TypeScript `interface`).\
To register custom nodes in a content model, augment its map.\
The nodes will be added to the corresponding union automatically.

For example, to register a custom node that can occur where [**phrasing**][content-phrasing] content is expected:

```ts
declare module '@flex-development/docast' {
  interface PhrasingContentMap {
    custom: CustomNode
  }
}
```

### `AutolinkContent`

```ts
type AutolinkContent = Text
```

**Autolink** content represents the URI or email address of an [**autolink**][nodes-autolink].\
By default, autolink content is represented by a [`Text`][nodes-text] node.

### `BlockContent`

```ts
type BlockContent =
  | Blockquote
  | BlockquotePrefix
  | Break
  | Code
  | CommentLinePrefix
  | Heading
  | Html
  | LinePrefix
  | LineSuffix
  | List
  | ListItemIndent
  | Paragraph
  | ThematicBreak
```

**Block** content consists of block-level markdown constructs, such as paragraphs, headings, lists,
and code blocks.\
It also includes structural layout associated with those constructs.

### `BlockquoteContent`

```ts
type BlockquoteContent = BlockContent | DefinitionContent
```

**Blockquote** content consists of [**block**][content-block] and [**definition**][content-definition] content
enclosed by a markdown [**blockquote**][nodes-blockquote].\
Structural layout, including explicit blockquote prefixes, is retained.

### `CodeContent`

```ts
type CodeContent = BlockquotePrefix | Break | CodeValue | CommentLinePrefix | LinePrefix | ListItemIndent
```

**Code** content represents the verbatim content of a fenced or indented [**code block**][nodes-code],
excluding its opening and closing fences.\
Line endings and structural indentation may be represented separately from the code values.

### `CodeFenceContent`

```ts
type CodeFenceContent = CodeInfo | CodeMeta | Whitespace
```

**CodeFence** content follows the delimiter sequence of an opening or closing code fence.\
It may include an info string, a meta string, and whitespace.\
Closing fences may contain only whitespace after their delimiter sequence.

### `CodeInfoContent`

```ts
type CodeInfoContent = StringContent | Text
```

**CodeInfo** content represents the first string following the delimiter sequence of an opening code fence.\
It is conventionally used to identify the language of the code block.

Character escapes and references are retained in their original form.\
Separating whitespace and the meta string are not considered to be content.

### `CodeMetaContent`

```ts
type CodeMetaContent = StringContent | Text | Whitespace
```

**CodeMeta** content represents additional information following the info string of an opening code fence.\
Its interpretation is implementation-specific.

Character escapes, references, and internal whitespace are retained.

### `CommentContent`

```ts
type CommentContent = CommentPadding | Summary | SummaryContent | Tag
```

**Comment** content consists of the syntax and structural layout occurring between the boundaries of a source
language [**comment**][nodes-comment].\
It may include frontmatter, a summary, markdown content, and tags.

Comment openers and closers are not considered to be content.

#### `FreeformCommentContent`

```ts
type FreeformCommentContent = Exclude<CommentContent, Summary>
```

**FreeformComment** content represents [**comment**][content-comment] content
that does not contain a [**summary**][nodes-summary].

### `DefinitionContent`

```ts
type DefinitionContent = Definition | FootnoteDefinition
```

**Definition** content consists of markdown constructs that associate labels with resources or other content.\
These constructs can be referenced from elsewhere in the documentation.

### `DefinitionDestinationContent`

```ts
type DefinitionDestinationContent = StringContent | Text | Whitespace
```

**DefinitionDestination** content represents the destination of a markdown link reference definition.\
It retains the original spelling of the destination, including character escapes and references.

Whitespace may occur in an angle-bracket-delimited destination.\
The enclosing angle brackets are not considered to be content.

### `DefinitionLabelContent`

```ts
type DefinitionLabelContent =
  | BlockquotePrefix
  | Break
  | CommentLinePrefix
  | LinePrefix
  | LineSuffix
  | ListItemIndent
  | StringContent
  | Text
  | Whitespace
```

**DefinitionLabel** content represents the label identifying a markdown link reference definition.\
It retains the original spelling, whitespace, and line endings of the label rather than its normalized identifier.

The enclosing square brackets are not considered to be content.

### `DefinitionTitleContent`

```ts
type DefinitionTitleContent =
  | BlockquotePrefix
  | Break
  | CommentLinePrefix
  | LinePrefix
  | LineSuffix
  | ListItemIndent
  | StringContent
  | Text
  | Whitespace
```

**DefinitionTitle** content represents the optional title associated with the destination
of a markdown link reference definition.\
It may contain character escapes, references, whitespace, and line endings.

The enclosing title markers are not considered to be content.

### `FootnoteContent`

```ts
type FootnoteContent = StringContent | Text
```

**Footnote** content represents the label identifying a markdown footnote definition or reference.\
Its original spelling is retained rather than normalized.

The enclosing square brackets and leading caret are not considered to be content.

### `FootnoteDefinitionContent`

```ts
type FootnoteDefinitionContent = BlockContent | DefinitionContent | Whitespace
```

**FootnoteDefinition** content represents the body of a markdown footnote definition, following its label
and colon.\
It may contain block content, definitions, and structural layout.

### `FrontmatterContent`

```ts
type FrontmatterContent = Yaml
```

**Frontmatter** content represents structured metadata associated with the documentation that follows it.\
By default, YAML frontmatter is supported by the content model.

Additional frontmatter formats may be registered by extensions.

### `HeadingContent`

```ts
type HeadingContent = PhrasingContent
```

**Heading** content represents the text and layout of an ATX or setext markdown heading.\
It consists of [**phrasing**][content-phrasing] content, excluding heading delimiter sequences and the
underline of a setext heading.

### `HeadingLineContent`

```ts
type HeadingLineContent = LineSuffix
```

**HeadingLine** content represents the content following the underline sequence of a setext heading.\
By default, this content consists only of a [**line suffix**][nodes-line-suffix].

### `HtmlContent`

```ts
type HtmlContent =
  | BlockquotePrefix
  | Break
  | Comment
  | CommentLinePrefix
  | HtmlValue
  | LinePrefix
  | ListItemIndent
  | Whitespace
```

**Html** content represents HTML in markdown block or phrasing content.\
It may contain raw HTML values, comments, and structural layout.

Extensions may register nodes representing parsed HTML syntax.

### `InlineCodeContent`

```ts
type InlineCodeContent =
  | BlockquotePrefix
  | Break
  | CommentLinePrefix
  | InlineCodePadding
  | InlineCodeValue
  | LinePrefix
  | ListItemIndent
```

**InlineCode** content represents the verbatim content and padding of a markdown code span, excluding its
enclosing backtick sequences.\
Character escapes, character references, and markdown phrasing constructs are not interpreted within the code value.

Original whitespace and structural layout are retained.

### `InlineTagContent`

```ts
type InlineTagContent = Identifier | StringContent | Text | Whitespace
```

**InlineTag** content represents the content following an [**inline tag**][nodes-inline-tag] name.\
It consists of single-line text, whitespace, and [**string**][content-string] content,
and may include [**identifier**][nodes-identifier] nodes.

The enclosing curly braces and tag name are not considered to be content.

### `LabelContent`

```ts
type LabelContent = PhrasingContent
```

**Label** content represents the descriptive content of a markdown [**link**][nodes-link] or [**image**][nodes-image].\
It may be empty or contain [**phrasing**][content-phrasing] content spanning multiple lines.

The enclosing square brackets are not considered to be content.

### `ListContent`

```ts
type ListContent = BlockquotePrefix | Break | CommentLinePrefix | LinePrefix | ListItem | ListItemIndent
```

**List** content consists of the items of an ordered or unordered markdown list
and their surrounding structural layout.\
Blank lines and other layout occurring between items are retained.

### `ListItemContent`

```ts
type ListItemContent = BlockContent | DefinitionContent
```

**ListItem** content represents the body of a markdown list item, excluding its initial prefix.\
It may contain block content, definitions, and structural layout, including indentation associated with continued lines.

### `PhrasingContent`

```ts
type PhrasingContent =
  | Autolink
  | BlockquotePrefix
  | Break
  | CommentLinePrefix
  | Emphasis
  | FootnoteReference
  | Html
  | Image
  | ImageReference
  | InlineCode
  | InlineTag
  | LinePrefix
  | LineSuffix
  | Link
  | LinkReference
  | ListItemIndent
  | StringContent
  | Strong
  | Text
  | Whitespace
```

**Phrasing** content consists of inline markdown constructs, such as text, emphasis, links, images, and code spans.\
It includes string content as well as whitespace and structural layout.

Phrasing content may span multiple lines where permitted by the surrounding construct.

### `ReferenceContent`

```ts
type ReferenceContent =
  | BlockquotePrefix
  | Break
  | CommentLinePrefix
  | LinePrefix
  | LineSuffix
  | ListItemIndent
  | StringContent
  | Text
  | Whitespace
```

**Reference** content represents the explicit label associating a markdown link or image
with a link reference definition.\
It retains the original spelling and layout of the label.

A collapsed reference contains no content.\
The enclosing square brackets are not considered to be content.

### `ResourceContent`

```ts
type ResourceContent =
  | BlockquotePrefix
  | Break
  | CommentLinePrefix
  | LinePrefix
  | LineSuffix
  | ListItemIndent
  | ResourceDestination
  | ResourceTitle
  | Whitespace
```

**Resource** content represents the destination, optional title, and layout of an explicit markdown link or
image resource.\
A resource may contain no content.

The enclosing parentheses are not considered to be content.

### `ResourceDestinationContent`

```ts
type ResourceDestinationContent = StringContent | Text | Whitespace
```

**ResourceDestination** content represents the destination of an explicit markdown link or image resource.\
It retains the original spelling of the destination, including character escapes and references.

Whitespace may occur in an angle-bracket-delimited destination.\
The enclosing angle brackets are not considered to be content.

### `ResourceTitleContent`

```ts
type ResourceTitleContent =
  | BlockquotePrefix
  | Break
  | CommentLinePrefix
  | LinePrefix
  | LineSuffix
  | ListItemIndent
  | StringContent
  | Text
  | Whitespace
```

**ResourceTitle** content represents the optional title associated with a markdown link or image resource.\
It may contain character escapes, references, whitespace, and line endings.

The enclosing title markers are not considered to be content.

### `RootContent`

```ts
type RootContent = CodeSegment | Comment
```

**Root** content represents the top-level documentation structure of a source file or documentation fragment.\
It consists of [**comments**][nodes-comment] and [**code segments**][nodes-code-segment] associating comments
with source language constructs.

### `StringContent`

```ts
type StringContent = CharacterEscape | CharacterReference | HexEscape | NulEscape | UnicodeEscape
```

**String** content consists of specialized syntax that can be interpreted within a string-like context, such
as character escapes and references.

String content is a restricted subset of [**phrasing**][content-phrasing] content.\
Nodes representing ordinary text, whitespace, and structural layout are registered separately
by the content maps that permit them.

### `SummaryContent`

```ts
type SummaryContent = BlockContent | DefinitionContent | FrontmatterContent | PhrasingContent
```

**Summary** content represents the introductory content of a [**comment**][nodes-comment].\
It may contain [**block**][content-block], [**definition**][content-definition],
[**frontmatter**][content-frontmatter], and [**phrasing**][content-phrasing] content.

The summary precedes subsequent documentation syntax, such as tags.

### `TagContent`

```ts
type TagContent = BlockContent | DefinitionContent | PhrasingContent | TypeMetadata
```

**Tag** content represents the metadata and descriptive content associated with a block [**tag**][nodes-tag].\
It may include [**type metadata**][nodes-type-metadata], [**block**][content-block],
[**definition**][content-definition], and [**phrasing**][content-phrasing] content.

The interpretation of this content is determined by the tag's semantics, rather than prescribed by `docast`.

#### `UntypedTagContent`

```ts
type UntypedTagContent = Exclude<TagContent, TypeMetadata>
```

**UntypedTag** content represents [**tag**][content-tag] content
that does not contain [**type metadata**][nodes-type-metadata].

### `ThematicBreakContent`

```ts
type ThematicBreakContent = ThematicBreakSequence | Whitespace
```

**ThematicBreak** content consists of sequences of matching thematic break markers and their separating
or trailing whitespace.\
Marker sequences contain asterisks, hyphens, or underscores.

### `TypeExpression`

```ts
type TypeExpression = TypeExpressionMap[keyof TypeExpressionMap]
```

**TypeExpression** content represents the syntax of types associated with documentation metadata.

docast does not prescribe a type expression grammar.\
The map is empty by default; language-specific extensions can register parsed type expression nodes.\
Unparsed expressions are represented by [**type expression value**][nodes-type-expression-value] nodes
in [**type metadata**][content-type-metadata] content.

When developing compilers and utilities compatible with docast,
the `TypeExpressionMap` should be augmented (and exported! \:wink:) to register custom nodes:

```ts
declare module '@flex-development/docast' {
  interface TypeExpressionMap {
    arrayType: ArrayType
    assertionPredicate: AssertionPredicate
    bigint: BigIntLiteral
    boolean: BooleanLiteral
    conditionalType: ConditionalType
    constructorType: ConstructorType
    functionType: FunctionType
    genericType: GenericType
    inferType: InferType
    intersectionType: IntersectionType
    nonNullableType: NonNullableType
    null: NullLiteral
    nullableType: NullableType
    number: NumberLiteral
    objectLiteralType: ObjectLiteralType
    optionalType: OptionalType
    parenthesizedType: ParenthesizedType
    propertyAccessType: PropertyAccessType
    string: StringLiteral
    super: Super
    templateLiteral: TemplateLiteral
    this: This
    tupleType: TupleType
    typeOperation: TypeOperation
    typePredicate: TypePredicate
    typeSymbol: TypeSymbol
    undefined: UndefinedLiteral
    unionType: UnionType
    variadicType: VariadicType
  }
}
```

### `TypeMetadataContent`

```ts
type TypeMetadataContent = Break | CommentLinePrefix | TypeExpression | TypeExpressionValue | Whitespace
```

**TypeMetadata** content represents a type expression embedded within documentation metadata,
together with its structural layout.\
[`TypeExpressionValue`][nodes-type-expression-value] nodes can be used to represent lines of
an unparsed type expression.

Type expression nodes may describe syntax specific to the surrounding source language
or another supported type grammar.\
Enclosing type metadata markers are not considered to be content.

### `YamlContent`

```ts
type YamlContent = Break | CommentLinePrefix | Whitespace | YamlValue
```

**Yaml** content represents the contents of a YAML frontmatter block, excluding its enclosing fences.\
By default, YAML is represented using [`YamlValue`][nodes-yaml-value] nodes and separately represented layout.

Extensions may register nodes representing parsed YAML syntax.

### `DocastNode`

```ts
type DocastNode =
  | AttentionMarker
  | Autolink
  | Blockquote
  | BlockquotePrefix
  | Break
  | CharacterEscape
  | CharacterEscapeValue
  | CharacterReference
  | CharacterReferenceMarker
  | CharacterReferenceValue
  | Code
  | CodeFence
  | CodeFenceSequence
  | CodeInfo
  | CodeMeta
  | CodeSegment
  | CodeValue
  | Comment
  | CommentCloser
  | CommentLinePrefix
  | CommentMarker
  | CommentOpener
  | CommentPadding
  | Definition
  | DefinitionDestination
  | DefinitionLabel
  | DefinitionTitle
  | DefinitionTitleMarker
  | DestinationMarker
  | Emphasis
  | EscapeMarker
  | Footnote
  | FootnoteDefinition
  | FootnoteReference
  | Heading
  | HeadingLine
  | HeadingSequence
  | HexEscape
  | HexEscapeValue
  | Html
  | HtmlValue
  | Identifier
  | Image
  | ImageReference
  | InlineCode
  | InlineCodePadding
  | InlineCodeSequence
  | InlineCodeValue
  | InlineTag
  | Label
  | LinePrefix
  | LineSuffix
  | Link
  | LinkReference
  | List
  | ListItem
  | ListItemIndent
  | ListItemMarker
  | ListItemPrefix
  | Namepath
  | NamepathConnector
  | NulEscape
  | NulEscapeValue
  | Paragraph
  | Reference
  | Resource
  | ResourceDestination
  | ResourceTitle
  | ResourceTitleMarker
  | Root
  | Strong
  | StrongSequence
  | Summary
  | Tag
  | TagName
  | Text
  | ThematicBreak
  | ThematicBreakSequence
  | TypeExpression
  | TypeExpressionValue
  | TypeMetadata
  | UnicodeEscape
  | UnicodeEscapeValue
  | Whitespace
  | Yaml
  | YamlValue
```

Union of all registered docast nodes.\
To register custom nodes, augment `NodeMap`.\
Type expression nodes registered in the [`TypeExpressionMap`][content-type-expression] are also included automatically.

Unlike [`AnyNode`][nodes-any-node], `DocastNode` is a registry-based union,
rather than a union derived from the descendants of [**root**][nodes-root].\
It is not a content category.

> 👉 **Note**: Registering a node does not establish where it may occur.\
> The appropriate content maps and parent interfaces determine the permitted location of a node.

## Glossary

See the [unist glossary][unist-glossary] for more terms.

### Comment

A region of source content used to provide additional information.

### Tag content

Text following a [**tag name**][nodes-tag-name] (e.g. `@example`, `@param`) up until the start of the next tag or
comment closer, or text following an [**inline tag**][nodes-inline-tag] name up until the closing punctuator (`}`).

## List of utilities

See the [unist list of utilities][unist-utilities] for more utilities.

- [`docast-util-from-comments`][docast-util-from-comments]
  — parse comments

## Project

### Version

docast adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

Ideas for new utilities and tools can be posted in [docast/ideas][docast-ideas].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[check-tag-names]: https://github.com/gajus/eslint-plugin-jsdoc-check-tag-names

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[content-autolink]: #autolinkcontent

[content-block]: #blockcontent

[content-blockquote]: #blockquotecontent

[content-code-fence]: #codefencecontent

[content-code-info]: #codeinfocontent

[content-code-meta]: #codemetacontent

[content-code]: #codecontent

[content-comment]: #commentcontent

[content-content]: #content

[content-definition-destination]: #definitiondestinationcontent

[content-definition-label]: #definitionlabelcontent

[content-definition-title]: #definitiontitlecontent

[content-definition]: #definitioncontent

[content-footnote-definition]: #footnotedefinitioncontent

[content-footnote]: #footnotecontent

[content-frontmatter]: #frontmattercontent

[content-heading-line]: #headinglinecontent

[content-heading]: #headingcontent

[content-html]: #htmlcontent

[content-inline-code]: #inlinecodecontent

[content-inline-tag]: #inlinetagcontent

[content-label]: #labelcontent

[content-list-item]: #listitemcontent

[content-list]: #listcontent

[content-model]: #content-model

[content-phrasing]: #phrasingcontent

[content-reference]: #referencecontent

[content-resource-destination]: #resourcedestinationcontent

[content-resource-title]: #resourcetitlecontent

[content-resource]: #resourcecontent

[content-root]: #rootcontent

[content-string]: #stringcontent

[content-summary]: #summarycontent

[content-tag]: #tagcontent

[content-thematic-break]: #thematicbreakcontent

[content-type-expression]: #typeexpression

[content-type-metadata]: #typemetadatacontent

[content-yaml]: #yamlcontent

[contributing]: ../../CONTRIBUTING.md

[docast-ideas]: https://github.com/flex-development/docast/discussions/new?category=idea

[docast-util-from-comments]: https://github.com/flex-development/docast-util-from-comments

[eslint]: https://eslint.org

[glossary-comment]: #comment-1

[glossary-tag-content]: #tag-content

[javascript]: https://www.ecma-international.org/ecma-262/9.0/index.html

[jsdoc]: https://jsdoc.app

[mdast]: https://github.com/syntax-tree/mdast

[nodes-any-node]: #anynode

[nodes-attention-marker]: #attentionmarker

[nodes-autolink]: #autolink

[nodes-blockquote-prefix]: #blockquoteprefix

[nodes-blockquote]: #blockquote

[nodes-break]: #break

[nodes-character-escape-value]: #characterescapevalue

[nodes-character-escape]: #characterescape

[nodes-character-reference-marker]: #characterreferencemarker

[nodes-character-reference-value]: #characterreferencevalue

[nodes-character-reference]: #characterreference

[nodes-code-fence-sequence]: #codefencesequence

[nodes-code-fence]: #codefence

[nodes-code-info]: #codeinfo

[nodes-code-meta]: #codemeta

[nodes-code-segment]: #codesegment

[nodes-code-value]: #codevalue

[nodes-code]: #code

[nodes-comment-closer]: #commentcloser

[nodes-comment-line-prefix]: #commentlineprefix

[nodes-comment-marker]: #commentmarker

[nodes-comment-opener]: #commentopener

[nodes-comment-padding]: #commentpadding

[nodes-comment]: #comment

[nodes-definition-destination]: #definitiondestination

[nodes-definition-label]: #definitionlabel

[nodes-definition-title-marker]: #definitiontitlemarker

[nodes-definition-title]: #definitiontitle

[nodes-definition]: #definition

[nodes-destination-marker]: #destinationmarker

[nodes-emphasis]: #emphasis

[nodes-escape-marker]: #escapemarker

[nodes-footnote-definition]: #footnotedefinition

[nodes-footnote-reference]: #footnotereference

[nodes-footnote]: #footnote

[nodes-heading-line]: #headingline

[nodes-heading-sequence]: #headingsequence

[nodes-heading]: #heading

[nodes-hex-escape-value]: #hexescapevalue

[nodes-hex-escape]: #hexescape

[nodes-html-value]: #htmlvalue

[nodes-html]: #html

[nodes-identifier]: #identifier

[nodes-image-reference]: #imagereference

[nodes-image]: #image

[nodes-inline-code-padding]: #inlinecodepadding

[nodes-inline-code-sequence]: #inlinecodesequence

[nodes-inline-code-value]: #inlinecodevalue

[nodes-inline-code]: #inlinecode

[nodes-inline-tag]: #inlinetag

[nodes-label]: #label

[nodes-line-prefix]: #lineprefix

[nodes-line-suffix]: #linesuffix

[nodes-link-reference]: #linkreference

[nodes-link]: #link

[nodes-list-item-indent]: #listitemindent

[nodes-list-item-marker]: #listitemmarker

[nodes-list-item-prefix]: #listitemprefix

[nodes-list-item]: #listitem

[nodes-list]: #list

[nodes-literal]: #literal

[nodes-namepath-connector]: #namepathconnector

[nodes-namepath]: #namepath

[nodes-node]: #node

[nodes-nul-escape-value]: #nulescapevalue

[nodes-nul-escape]: #nulescape

[nodes-paragraph]: #paragraph

[nodes-parent]: #parent

[nodes-reference]: #reference

[nodes-resource-destination]: #resourcedestination

[nodes-resource-title-marker]: #resourcetitlemarker

[nodes-resource-title]: #resourcetitle

[nodes-resource]: #resource

[nodes-root]: #root

[nodes-strong-sequence]: #strongsequence

[nodes-strong]: #strong

[nodes-summary]: #summary

[nodes-tag-name]: #tagname

[nodes-tag]: #tag

[nodes-text]: #text

[nodes-thematic-break-sequence]: #thematicbreaksequence

[nodes-thematic-break]: #thematicbreak

[nodes-type-expression-value]: #typeexpressionvalue

[nodes-type-metadata]: #typemetadata

[nodes-unicode-escape-value]: #unicodeescapevalue

[nodes-unicode-escape]: #unicodeescape

[nodes-whitespace]: #whitespace

[nodes-yaml-value]: #yamlvalue

[nodes-yaml]: #yaml

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[structuredtags]: https://github.com/gajus/eslint-plugin-jsdoc-structuredtags

[tsdoc]: https://tsdoc.org

[typedoc]: https://github.com/TypeStrong/typedoc

[types-any-parent]: #anyparent

[types-child]: #child

[types-code-segment-name]: #codesegmentname

[types-comment-markers]: #commentmarkers

[types-data]: #data

[types-docast-node]: #docastnode

[types-freeform-comment-content]: #freeformcommentcontent

[types-serialized-attention-marker]: #serializedattentionmarker

[types-serialized-character-reference-marker]: #serializedcharacterreferencemarker

[types-serialized-comment-marker]: #serializedcommentmarker

[types-serialized-definition-title-marker]: #serializeddefinitiontitlemarker

[types-serialized-list-item-marker]: #serializedlistitemmarker

[types-serialized-marker]: #serializedmarker

[types-serialized-namepath-connector]: #serializednamepathconnector

[types-serialized-resource-title-marker]: #serializedresourcetitlemarker

[types-serialized-tag-name]: #serializedtagname

[types-untyped-tag-content]: #untypedtagcontent

[typescript]: https://typescriptlang.org

[unist-child]: https://github.com/syntax-tree/unist#child

[unist-data]: https://github.com/syntax-tree/unist#data

[unist-descendant]: https://github.com/syntax-tree/unist#descendant

[unist-glossary]: https://github.com/syntax-tree/unist#glossary

[unist-leaf]: https://github.com/syntax-tree/unist#leaf

[unist-node]: https://github.com/syntax-tree/unist#node

[unist-parent]: https://github.com/syntax-tree/unist#parent

[unist-root]: https://github.com/syntax-tree/unist#root

[unist-syntax-tree]: https://github.com/syntax-tree/unist#syntax-tree

[unist-tree]: https://github.com/syntax-tree/unist#tree

[unist-utilities]: https://github.com/syntax-tree/unist#list-of-utilities

[unist]: https://github.com/syntax-tree/unist

[wiki-comment]: https://en.wikipedia.org/wiki/Comment_\(computer_programming\)
