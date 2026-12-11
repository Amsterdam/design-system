---
name: write-unit-tests
description: Write the unit tests of a new component or subcomponent in the Amsterdam Design System. Use this when a component is added, when a component has no test file yet, or when asked to complete the tests of a component.
license: CC0-1.0
---

<!-- @license CC0-1.0 -->

# Writing the unit tests of a new component

Our guide is [documentation/unit-tests.md](../../../documentation/unit-tests.md).
Read it in full, then follow [How to set up the tests of a new component](../../../documentation/unit-tests.md#how-to-set-up-the-tests-of-a-new-component).
This file adds only what an agent gets wrong.

- For a new component, start from `pnpm run plop` and its five baseline tests.
  For a subcomponent or an existing component without a test file, copy the five baseline tests from `plop-templates/react.test.tsx.hbs`, and do not rerun the generator.
  Never delete one of the five.
- Read the source before you write any test.
  Decide which characteristics apply from the source, not from the props table in Storybook or from the tests of another component.
- Do not add a test that only raises coverage.
  Each test checks a behaviour that a consumer can see.
- Assert the exact result the title names, such as `toHaveClass('ams-paragraph--inverse')`.
  Do not settle for `toBeInTheDocument` outside the tests about whether something is there.
- Finish by running `pnpm --filter @amsterdam/design-system-react test`, and read the new file from top to bottom.
