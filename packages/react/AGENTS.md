<!-- @license CC0-1.0 -->

# React Package — Agent Instructions

These instructions are additive to the root [AGENTS.md](../../AGENTS.md). Read that first.

Full conventions: [documentation/coding-conventions.md](documentation/coding-conventions.md)

## Key conventions

Agent-critical points:

- **Barrel imports**: barrel files (`index.ts`) exist for external consumers only. Never use them for imports within the same package — this causes cyclic dependencies, and ESLint reports it. Import directly from the source file (e.g. `import type { HeadingProps } from '../Heading/Heading'`).
- **Never use default exports** — use named exports only.
- **ForwardRef**: wrap every component with `forwardRef` (imported directly from `'react'`, not via `React.forwardRef`). Set `displayName` on the result.
- **restProps and clsx**: always destructure known props and spread `...restProps` onto the root element. Merge class names with `clsx('ams-<component-name>', className)` — never use template literals or string concatenation.
- **Subcomponents**: keep in separate files (`GridCell.tsx` alongside `Grid.tsx`), each with their own test file. Do not export subcomponent values from the package barrel — only export their prop types.
- **Screen reader text**: use `ams-visually-hidden` — not `aria-label` (not reliably auto-translated). Other ARIA attributes (`aria-describedby`, `aria-expanded`, `role`) are fine.
- **Styling imports**: never import CSS or SCSS files inside a React component. Components should emit class names only; styling comes from the design system CSS package and consumer/app-level styles (including Storybook globals).
- **Dependencies and config**: do not introduce new runtime dependencies (UI libraries, state managers, date libraries, etc.) or change ESLint, TypeScript, Vitest, or Storybook configuration unless explicitly requested for the task.
- **Component typing style**: do not use `React.FC` or `React.VFC`; prefer plain function components wrapped in `forwardRef` with explicit props types.

## CSS class names

- Base: `ams-<component-name>`
- Modifier: `ams-<component-name>--<variant>`
- Always accept a `className` prop for consumer customisation.

## Props

All props must have JSDoc descriptions. Use `type` (not `interface`) for prop type definitions.
Reuse existing shared types where they already exist; do not introduce new "common" prop types or helpers unless there is a clear, documented need.

## TSDoc

Place a JSDoc block directly above the exported component declaration.
Write one or two sentences that describe what the component is and why it exists in the design system.
Keep it focused on the component's unique role; omit usage hints, visual and implementation details, and content guidance.
Do not open with the component's own name — the title shown above it already provides that context.
Do not include guidelines, WCAG references, or usage examples — those belong in the Storybook MDX file.
Storybook reads this comment via react-docgen and renders it on the documentation page; it also surfaces in IDE tooltips.

```tsx
/**
 * One or two sentences that describe what the component is and why it exists.
 */
export const ComponentName = forwardRef(/* … */)
```

See [documentation/component-docs.md](../../documentation/component-docs.md) for the full convention.
Write TSDoc as [documentation/writing.md](../../documentation/writing.md) sets out: British English, and one sentence per line.

## File locations

| File           | Location                     |
| -------------- | ---------------------------- |
| Component      | `src/<Name>/<Name>.tsx`      |
| Tests          | `src/<Name>/<Name>.test.tsx` |
| Barrel         | `src/<Name>/index.ts`        |
| Package export | `src/index.ts`               |

## Unit tests

Config: `vitest.config.ts` (jsdom, excludes `**/dist/**`).
Follow [documentation/unit-tests.md](../../documentation/unit-tests.md) for which tests to write, how to write them, and how to title them.
Every exported component, and every subcomponent attached to one, starts with these five tests, in this order:

```tsx
describe('ComponentName', () => {
  it('renders', () => {
    /* ... */
  })
  it('renders the design system class name', () => {
    /* ... */
  })
  it('renders an extra class name', () => {
    /* ... */
  })
  it('forwards the ref', () => {
    /* ... */
  })
  it('passes additional props', () => {
    /* ... */
  })
  // Tests per characteristic, in the order of the guide
})
```

Use semantic queries: `getByRole`, `getByLabelText`, `getByText`.
Use `container.querySelector(':only-child')` only for a root element without a role.
Never use `getByTestId` or `data-testid`.

Run from the repository root:

- `pnpm --filter @amsterdam/design-system-react test`
- `pnpm --filter @amsterdam/design-system-react watch:test` (watch mode)
