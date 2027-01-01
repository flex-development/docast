/**
 * @file Type Tests - content
 * @module docast/content/tests/unit-d/content
 */

import type {
  AutolinkContent,
  BlockContent,
  BlockquoteContent,
  CodeContent,
  CodeFenceContent,
  CodeInfoContent,
  CodeMetaContent,
  CommentContent,
  DefinitionContent,
  DefinitionDestinationContent,
  DefinitionLabelContent,
  DefinitionTitleContent,
  FootnoteContent,
  FootnoteDefinitionContent,
  FrontmatterContent,
  HeadingContent,
  HeadingLineContent,
  HtmlContent,
  InlineCodeContent,
  InlineTagContent,
  LabelContent,
  ListContent,
  ListItemContent,
  PhrasingContent,
  ReferenceContent,
  ResourceContent,
  ResourceDestinationContent,
  ResourceTitleContent,
  RootContent,
  StringContent,
  SummaryContent,
  TagContent,
  ThematicBreakContent,
  TypeExpression,
  TypeMetadataContent,
  YamlContent
} from '@flex-development/docast'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../content.mts'

describe('unit-d:content/content', () => {
  it('should equal union of registered content model nodes', () => {
    // Arrange
    type Expect =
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

    // Expect
    expectTypeOf<TestSubject>().toEqualTypeOf<Expect>()
  })
})
