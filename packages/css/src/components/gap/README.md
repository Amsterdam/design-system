<!-- @license CC0-1.0 -->

# Gap

Adds white space between a set of elements.

## Class names

Five options are available for the width or height of the gap:

- `ams-gap-xs`
- `ams-gap-s`
- `ams-gap-m`
- `ams-gap-l`
- `ams-gap-xl`

These classes apply the [design tokens for space](https://designsystem.amsterdam/?path=/docs/brand-design-tokens-space--docs).

Because spacing is responsive, the gaps are as well.
They are also smaller in [Compact Mode](https://designsystem.amsterdam/?path=/docs/docs-guidelines-modes--docs).

## Guidelines

- Use this utility class to vertically separate the children of a parent element from each other.
- Do not use it on the Grid component.
  Grid is responsible for its own gaps.
- Do not use it on Link List, Ordered List or Unordered List.
  Their items have space between them already, and the gap adds to it.
- Do not use it for text – various types of elements require different amounts of space between them.
  Wrap editorial content in the [Prose](https://designsystem.amsterdam/?path=/docs/utilities-css-prose--docs) utility class to have all spacing set automatically.
- It can be used on any other element and sets the `gap` CSS property.
  It also makes the element a grid container; the gap would be ignored otherwise.
  These declarations are marked with the `!important` flag to ensure they override any other gaps and display modes.
- To add a gap between 2 siblings, the first one can be given a [Margin Bottom](https://designsystem.amsterdam/?path=/docs/utilities-css-margin--docs) instead.
  This may be preferable because it doesn’t change the parent’s display mode.
