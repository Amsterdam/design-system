/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'

import { checkTestFile, findMissingTestFiles } from './check-unit-tests.mjs'

const componentSource = "Button.displayName = 'Button'"

const baseline = `  it('renders', () => {})

  it('renders the design system class name', () => {})

  it('renders an extra class name', () => {})

  it('forwards the ref', () => {})

  it('passes additional props', () => {})
`

const check = (sourceText, options = {}) =>
  checkTestFile({ componentSource, fileName: 'Button.test.tsx', requiresBaseline: true, sourceText, ...options })

test('accepts a component that follows the guide', () => {
  assert.deepEqual(check(`describe('Button', () => {\n${baseline}})\n`), [])
})

test('asks for every baseline test', () => {
  const missing = baseline.replace("  it('forwards the ref', () => {})\n\n", '')

  assert.deepEqual(check(`describe('Button', () => {\n${missing}})\n`), [
    'lacks the baseline test matching /^forwards the ref$/',
  ])
})

test('accepts the variants of a baseline title', () => {
  const variant = baseline.replace('renders an extra class name', 'renders an extra class name on the input')

  assert.deepEqual(check(`describe('Button', () => {\n${variant}})\n`), [])
})

test('asks for the baseline only for a component that needs it', () => {
  assert.deepEqual(
    check("describe('Button', () => {\n  it('renders', () => {})\n})\n", { requiresBaseline: false }),
    [],
  )
})

test('asks for a root describe that names the display name', () => {
  assert.deepEqual(check(`describe('Knop', () => {\n${baseline}})\n`), [
    'has the root describe ‘Knop’, but the guide asks for ‘Button’',
  ])
})

test('asks for one root describe in a component file', () => {
  assert.deepEqual(check(`describe('Button', () => {})\n\ndescribe('Button', () => {})\n`), [
    'has 2 root describe blocks, but a component has one',
  ])
})

test('names the root describe of a helper after its file', () => {
  const options = { componentSource: '', fileName: 'useThing.test.ts', requiresBaseline: false }

  assert.deepEqual(checkTestFile({ ...options, sourceText: "describe('useThing', () => {})\n" }), [])
  assert.deepEqual(checkTestFile({ ...options, sourceText: "describe('useOther', () => {})\n" }), [
    'has the root describe ‘useOther’, but the guide asks for ‘useThing’',
  ])
})

test('allows a helper file to describe several functions', () => {
  const sourceText = "describe('first', () => {})\n\ndescribe('second', () => {})\n"

  assert.deepEqual(
    checkTestFile({ componentSource: '', fileName: 'utils.test.ts', requiresBaseline: false, sourceText }),
    [],
  )
})

test('asks for curly quotes in a title', () => {
  const sourceText = `describe('Button', () => {\n${baseline}\n  it("renders for 'primary'", () => {})\n})\n`

  assert.deepEqual(check(sourceText), [
    `has the title ‘renders for 'primary'’, which uses a straight quote instead of ‘ ’ or ’`,
  ])
})

test('asks for the order of the guide', () => {
  const swapped = baseline.replace(
    "  it('renders', () => {})\n\n  it('renders the design system class name', () => {})\n",
    "  it('renders the design system class name', () => {})\n\n  it('renders', () => {})\n",
  )

  assert.deepEqual(check(`describe('Button', () => {\n${swapped}})\n`), [
    'is not in the order of the guide, run node scripts/reorder-unit-tests.mjs',
  ])
})

test('asks for set-up code above the first test, so that the order can be checked', () => {
  const sourceText = `describe('Button', () => {\n${baseline}\n  const label = 'Label'\n\n  it('renders a label', () => {})\n})\n`

  assert.deepEqual(check(sourceText), [
    'cannot be checked for order (Button: set-up code between the tests): move the set-up code above the first test',
  ])
})

test('asks for a test file of every component that has a source file', () => {
  const directory = mkdtempSync(join(tmpdir(), 'unit-tests-'))

  try {
    mkdirSync(join(directory, 'Accordion'))
    for (const file of ['Accordion.tsx', 'Accordion.test.tsx', 'AccordionSection.tsx']) {
      writeFileSync(join(directory, 'Accordion', file), '')
    }

    assert.deepEqual(findMissingTestFiles(['Accordion', 'AccordionSection', 'useThing'], directory), [
      'AccordionSection has no AccordionSection.test.tsx',
    ])
  } finally {
    rmSync(directory, { force: true, recursive: true })
  }
})
