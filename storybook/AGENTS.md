<!-- @license CC0-1.0 -->

# Storybook — Agent Instructions

These instructions are additive to the root [AGENTS.md](../AGENTS.md). Read that first.

## Story files

Most components have three story files in `src/components/<Name>/` (some may also have subcomponent story files):

| File                      | Purpose                                         |
| ------------------------- | ----------------------------------------------- |
| `<Name>.docs.mdx`         | Documentation page; renders the TSDoc rationale |
| `<Name>.stories.tsx`      | Usage examples for all relevant variants        |
| `<Name>.test.stories.tsx` | Visual, interaction, and accessibility tests    |

Meta title format: `Components/<Category>/<Component Name>`

Valid categories (use exactly these):

- `Buttons` — Button, Icon Button
- `Containers` — Accordion, Data List, Dialog, Modal Dialog, Page, Page Footer, Page Header, Progress List, Spotlight, Table, Tabs
- `Feedback` — Alert, Avatar, Badge, Skeleton, Spinner
- `Forms` — all form-related components (Checkbox, Field, Label, Select, Text Input, etc.)
- `Layout` — Action Group, Breakout, Column, Grid, Overlap, Row
- `Media` — Figure, Icon, Image, Image Slider, Logo
- `Navigation` — Breadcrumb, Calendar, Call to Action Link, Card, Link, Link List, Menu, Pagination, Skip Link, Standalone Link, Tab Navigation, Table of Contents
- `Text` — Blockquote, Description List, Heading, Mark, Metadata, Ordered List, Paragraph, Unordered List

When adding a new component, choose the most fitting existing category. Agents must not introduce new categories; creation of new categories requires explicit human approval.

## Imports

- Import the primary component of a story from `@amsterdam/design-system-react/src` (source, not dist). Helper components used for composition (e.g. Grid, Paragraph) may be imported from `@amsterdam/design-system-react` (the package barrel).
- CSS is loaded globally via `config/preview.tsx` — do not import CSS or SCSS in individual story files.
- Import Storybook types from `@storybook/react-vite`.
- Test stories typically spread the main story's meta: `const meta = { ...accordionMeta, title: '...' } satisfies Meta<typeof Component>`.

## Docs

`<Title />` and `<Description of={…} />` render the component's name and rationale from its TSDoc comment via react-docgen.
Add further documentation in the structured MDX sections below them.
See [documentation/component-docs.md](../documentation/component-docs.md) for the full content model and section order.
Write the MDX as [documentation/writing.md](../documentation/writing.md) sets out: British English, and one sentence per line.

A page template under `src/pages/` opens its docs page with an Anatomy section instead: a schematic of the page, read from the story itself.
See [documentation/page-anatomy.md](../documentation/page-anatomy.md) for how to add one.

For the Design and Accessibility sections specifically, see [documentation/design-and-accessibility-sections.md](../documentation/design-and-accessibility-sections.md), with [documentation/wcag-citations.md](../documentation/wcag-citations.md) for citing a criterion and [documentation/element-semantics.md](../documentation/element-semantics.md) for what screen readers do with an element.

## Page templates

Pages under `src/pages/` are worked examples that people copy, so they follow their own conventions.
See [documentation/page-templates.md](../documentation/page-templates.md) for building one, plus [documentation/page-layout-and-spacing.md](../documentation/page-layout-and-spacing.md) for the Grid and vertical space lookups, [documentation/page-template-comments.md](../documentation/page-template-comments.md) for the canonical comment set, and [documentation/code-panel-source.md](../documentation/code-panel-source.md) for the hand-written `parameters.docs.source.code`.

A CSS-only utility under `src/utilities/` has no TSDoc to read from.
Its docs page imports the README from the CSS package and renders it with `<Markdown>{README}</Markdown>` in place of `<Title />` and `<Description />`.

## Visual tests (Chromatic)

- One story per visual variant / state in `<Name>.test.stories.tsx`.
- Tag test stories with `['!dev', '!autodocs', '!manifest']` to exclude them from docs, development views and the component manifest.
- Tag a subcomponent's stories with `['!manifest']` too. They share their parent's title, so they resolve to the same component id and would otherwise replace the parent in the manifest. Declare the parts under `subcomponents` on the parent meta instead.
- `renderComponentVariants` builds its matrix from `context.argTypes`, and only an `enum` or a `boolean` yields values. A prop the docgen analyser cannot resolve reports `type: none` and drops off its axis, which shortens the snapshot without failing anything. `buildVariantMatrix` therefore throws when a prop's control offers a choice it found no values for. Give the prop a type the analyser resolves, add it to `_common/variantFixtures.ts`, name it in `NON_VISUAL_PROP_NAMES` when it cannot change how the component looks or in `UNVARIED_PROP_NAMES` when its values are snapshotted elsewhere, or build the story by hand and say why in a comment above its `render`, the way Breakout does.
- CSS utilities under `src/utilities/` have test stories too, but cannot use `renderComponentVariants`: the component next to each one is a mock that renders a bare element, so a generated matrix would leave the utility class off. Build the matrix by hand from the scale the CSS ships, and check that scale in the `.scss` file rather than in the mock's props — `ams-mb-2xl` exists in CSS but not in the mock. When a utility has no variants, put the `render` on the meta and let the test story inherit it.
- Page templates have no test stories: Chromatic snapshots every story under `Pages/` directly, so a new page story is a new snapshot. Docs entries are not snapshotted, so `Introduction` pages and generated `Docs` tabs are free. Do not add `<Name>.test.stories.tsx` under `src/pages/`.
- The CSS pseudo-state simulation addon (`:hover`, `:focus`, etc.) loads only in Chromatic CI, via `IS_CHROMATIC` (set by `build:chromatic`). It is deliberately not loaded in local development, where its CSS rewrite breaks focus-hidden selectors like the Skip Link's. See `config/main.ts`. Do not set `IS_CHROMATIC` manually.
- Visual changes must be reviewed and approved in the Chromatic dashboard before merging.
- **Never approve Chromatic changes as an agent** — visual approval is a human responsibility.

## Interaction tests

- Use the Storybook `play` function in `<Name>.test.stories.tsx`.
- Required for components with custom interactive behaviour.
- Wrap all tests in a `describe` block named after the component.
- One behaviour per test, isolated and descriptive.

Do not add ad-hoc debug or sandbox stories; every story should represent a realistic, documented variant or behaviour of the component.

## Accessibility tests

Enforced globally via Storybook defaults — no per-component setup needed. Do not regress contrast, roles, or reading order.

## CI

Full reference: [`../documentation/tests.md`](../documentation/tests.md). Interaction, visual, and accessibility tests run via Chromatic. All must pass and visual changes must be approved before merging.

Chromatic runs automatically when a draft PR is marked as ready for review. To trigger it manually, comment `/chromatic test` on the pull request.

## Unit tests

Utility functions in `src/_common/` have unit tests (`*.test.ts`) run by Vitest (config: `vitest.config.ts`). When adding or modifying utilities, ensure tests are added or updated.

## Configuration

- Global styles and package imports: `config/preview.tsx`
- Static assets (`packages-proprietary/assets`) and Chromatic pseudo-state setup: `config/main.ts`

## MCP server

The `@storybook/addon-mcp` addon (registered in `config/main.ts`) serves a Model Context Protocol endpoint at `http://localhost:6006/mcp` while `pnpm run watch:storybook` is running; the URL follows the dev-server port.
It exposes the components, props, stories, and docs of the design system to MCP-capable AI agents such as GitHub Copilot, so agents reuse existing components instead of inventing markup.
No single MCP config file works across editors, so we do not commit editor-specific config; connection guidance lives in the AI assistance guidelines page (`src/docs/guidelines/ai-assistance.docs.mdx`).
