import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import testingLibrary from 'eslint-plugin-testing-library'
import { fileURLToPath } from 'node:url'

/* The unscoped React ruleset. Other packages that ship React code apply it to their own globs. */
export const reactPreset = {
  plugins: {
    react,
    'react-hooks': reactHooks,
  },
  rules: {
    ...react.configs.recommended.rules,
    ...reactHooks.configs.recommended.rules,
    'react/jsx-uses-react': 'off', // The parser already marks the React import as used where JSX appears
    'react/jsx-uses-vars': 'off', // ESLint already counts JSX tags as references to their components
    'react/prefer-read-only-props': 'error',
    'react/prop-types': 'off', // TypeScript types replace prop-types
    'react/react-in-jsx-scope': 'off',
  },
  settings: {
    // TODO: Detection crashes on ESLint 10 in eslint-plugin-react 7.37. Restore 'detect' once it supports ESLint 10.
    react: { version: '18.3' },
  },
}

export default [
  // React
  {
    name: 'amsterdam-design-system/react',

    extends: [reactPreset],
    files: ['packages/react/**/*.{js,jsx,ts,tsx}'],
  },

  // Imports within the React package
  {
    name: 'amsterdam-design-system/react-no-barrel-imports',

    files: ['packages/react/src/**/*.{ts,tsx}'],
    ignores: ['packages/react/src/**/index.ts'],
    rules: {
      'import-x/no-restricted-paths': [
        'error',
        {
          basePath: fileURLToPath(new URL('../..', import.meta.url)),
          zones: [
            {
              from: './packages/react/src/**/index.ts',
              message: 'Import from the file that defines the export, not from a barrel (index.ts).',
              target: './packages/react/src/**/*.{ts,tsx}',
            },
          ],
        },
      ],
    },
  },

  // Unit tests, as the unit test guide asks (documentation/unit-tests.md)
  {
    name: 'amsterdam-design-system/react-unit-tests',

    files: ['packages/react/src/**/*.test.{ts,tsx}'],
    plugins: {
      'testing-library': testingLibrary,
    },
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          message: 'Repeat a test with forEach and a template literal title, not with each.',
          selector: "MemberExpression[object.name=/^(it|test)$/][property.name='each']",
        },
        {
          message: 'Find the element by role, label or text, or by a class name inside an element found that way.',
          selector: "JSXAttribute[name.name='data-testid']",
        },
        {
          message: 'Click with user-event, which moves focus like a real click.',
          selector: "CallExpression[callee.property.name='click'][arguments.length=0]",
        },
      ],
      'testing-library/await-async-events': 'error',
      'testing-library/await-async-queries': 'error',
      'testing-library/await-async-utils': 'error',
      'testing-library/no-await-sync-events': 'error',
      'testing-library/no-await-sync-queries': 'error',
      'testing-library/no-debugging-utils': 'error',
      'testing-library/no-dom-import': 'error',
      'testing-library/no-global-regexp-flag-in-query': 'error',
      'testing-library/no-manual-cleanup': 'error',
      'testing-library/no-promise-in-fire-event': 'error',
      'testing-library/no-render-in-lifecycle': 'error',
      'testing-library/no-test-id-queries': 'error',
      'testing-library/no-unnecessary-act': 'error',
      'testing-library/no-wait-for-multiple-assertions': 'error',
      'testing-library/no-wait-for-side-effects': 'error',
      'testing-library/no-wait-for-snapshot': 'error',
      'testing-library/prefer-explicit-assert': 'error',
      'testing-library/prefer-find-by': 'error',
      'testing-library/prefer-presence-queries': 'error',
      'testing-library/prefer-query-by-disappearance': 'error',
      'testing-library/prefer-query-matchers': 'error',
      'testing-library/prefer-screen-queries': 'error',
      'testing-library/prefer-user-event': ['error', { allowedMethods: ['keyDown'] }],
      'testing-library/prefer-user-event-setup': 'error',
      'vitest/no-disabled-tests': 'error',
      'vitest/prefer-lowercase-title': ['error', { ignore: ['describe'] }],
      'vitest/prefer-todo': 'error',
      'vitest/require-top-level-describe': 'error',
      'vitest/valid-title': [
        'error',
        { mustMatch: { it: ['^(\\S+\\s){0,11}\\S+$', 'A test title has at most 12 words.'] } },
      ],
    },
  },

  // Logos in React
  {
    name: 'amsterdam-design-system/generated-logos',

    files: ['packages/react/src/Logo/brands/*Logo.tsx'],
    rules: {
      'padding-line-between-statements': [
        'error',
        { blankLine: 'always', next: 'expression', prev: 'const' },
        { blankLine: 'always', next: 'export', prev: 'expression' },
      ],
    },
  },
]
