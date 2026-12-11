/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join, relative } from 'node:path'
import { parseArgs } from 'node:util'

const require = createRequire(import.meta.url)
const ts = require('typescript')

export const baselinePatterns = [
  /^renders$/,
  /^renders the design system class names?$/,
  /^renders an extra class name( on the \w+)?$/,
  /^forwards the ref$/,
  /^passes additional props( to the \w+)?$/,
]

export const baselineTitles = [
  'renders',
  'renders the design system class name',
  'renders an extra class name',
  'forwards the ref',
  'passes additional props',
]

export const characteristics = [
  'Polymorphic element',
  'Heading level',
  'Variants',
  'State',
  'Text',
  'Other content',
  'Default values',
  'Ids and ARIA',
  'Visually hidden text',
  'Custom link component',
  'Controlled and uncontrolled',
  'Event callbacks',
  'Icons',
  'Subcomponents',
  'Static methods',
  'Language and direction',
  'Context',
  'Keyboard and focus',
  'Viewport',
  'Deprecation',
  'Conditional parts',
  'Computed content',
  'Native element',
]

const rules = [
  [
    /^(opens the dialog (matching|with)|closes the dialog (containing|with)|calls close on the closest)\b|^does not throw (without an ancestor dialog|when the selector matches|outside a dialog)/,
    'Static methods',
  ],
  [
    /controlled|^follows changes to |^ignores default|^(expands|collapses) when (default)?[Ee]xpanded/,
    'Controlled and uncontrolled',
  ],
  [/deprecat|^warns\b|^does not warn\b/, 'Deprecation'],
  [/link ?component|forwards? the ref to an? (intrinsic|custom)/i, 'Custom link component'],
  [/^renders an? \S+ element\b/, 'Polymorphic element'],
  [/headingLevel|^renders the heading at/, 'Heading level'],
  [/visually hidden/, 'Visually hidden text'],
  [/icons?\b/i, 'Icons'],
  [/^renders its subcomponents/, 'Subcomponents'],
  [/^passes \S+ to its subcomponents/, 'Context'],
  [/^(calls|does not call) on[A-Z]|^does not throw without on[A-Z]/, 'Event callbacks'],
  [/focus|\bkeys?\b|arrow keys|\b(Tab|Escape|Enter|Home|End|Space)\b/, 'Keyboard and focus'],
  [/\bwindow\b|\bviewport\b|becomes (wide|narrow)/, 'Viewport'],
  [/\bdir\b|\blocale\b|\blang\b/, 'Language and direction'],
  [/class name/, 'Variants'],
  [/^generates (a unique |an? )?id|^links |(?<!with )aria-(?!invalid)|\brole\b|^labels /, 'Ids and ARIA'],
  [/^is (not )?\w+( by default| when)|^omits \S+ when|^(checked|disabled|invalid|indeterminate|open)$/, 'State'],
  [/^renders a default /, 'Default values'],
  [/^renders nothing|^does not render /, 'Conditional parts'],
  [/\bhref\b|^sets (type|autocomplete|size)\b|^calls onChange/, 'Native element'],
  [/^renders (the|a custom) (label|title|heading|text|caption|description|accessible name|tagline|hint)\b/, 'Text'],
  [/^renders a custom \w+(Label|AccessibleName|Text|Title)\b/, 'Text'],
  [/^formats |^returns |\blines\b/, 'Computed content'],
]

// These match the wording of almost any title, so they only count when no rule above matches.
const fallbackRules = [
  [/^sets \S+ ‘[^’]*’ by default|by default$/, 'Default values'],
  [/^renders (the|a custom|its) /, 'Other content'],
]

const byListOrder = (a, b) => characteristics.indexOf(a) - characteristics.indexOf(b)

// A test that fits several characteristics goes under the first of them in the guide's list.
export function classify(title) {
  if (title === undefined) return undefined
  const matches = rules.filter(([pattern]) => pattern.test(title)).map(([, characteristic]) => characteristic)
  if (matches.length) return matches.toSorted(byListOrder)[0]
  return fallbackRules
    .filter(([pattern]) => pattern.test(title))
    .map(([, characteristic]) => characteristic)
    .toSorted(byListOrder)[0]
}

const testFunctions = new Set(['it', 'test'])

function calleeRoot(call) {
  let callee = call.expression
  while (ts.isPropertyAccessExpression(callee)) callee = callee.expression
  return ts.isIdentifier(callee) ? callee.text : undefined
}

function isCall(statement) {
  return ts.isExpressionStatement(statement) && ts.isCallExpression(statement.expression)
}

function titleOf(call) {
  const argument = call.arguments[0]
  if (!argument) return undefined
  if (ts.isStringLiteralLike(argument)) return argument.text
  if (ts.isTemplateExpression(argument)) return argument.getText().slice(1, -1)
  return undefined
}

function findTests(node) {
  const tests = []
  const visit = (child) => {
    if (ts.isCallExpression(child) && testFunctions.has(calleeRoot(child))) tests.push(child)
    else ts.forEachChild(child, visit)
  }
  visit(node)
  return tests
}

function describeBody(call) {
  const callback = call.arguments[1]
  if (callback && (ts.isArrowFunction(callback) || ts.isFunctionExpression(callback)) && ts.isBlock(callback.body)) {
    return callback.body
  }
  return undefined
}

// A unit is a statement that holds tests: a test, a nested describe, or a loop over tests.
function toUnit(statement) {
  if (!isCall(statement)) return undefined
  const call = statement.expression
  const root = calleeRoot(call)

  if (testFunctions.has(root)) return { title: titleOf(call), kind: 'test', statement }

  const innerTitles = findTests(statement).map(titleOf)
  if (root === 'describe') return { title: titleOf(call), innerTitles, kind: 'describe', statement }
  return innerTitles.length ? { title: innerTitles[0], innerTitles, kind: 'loop', statement } : undefined
}

// A describe or a loop goes where the earliest characteristic among its tests goes, whatever their order.
function classifyUnit(unit) {
  const characteristic = classify(unit.title)
  if (characteristic || !unit.innerTitles) return characteristic
  return unit.innerTitles.map(classify).filter(Boolean).sort(byListOrder)[0]
}

const defaultTitle = /\bby default\b|^renders a default\b/

// Within a characteristic the default comes first, then the options in the order the source declares them.
function withinCharacteristic(title, componentSource) {
  const value = title?.match(/‘([^’]+)’/)?.[1]
  const index = value === undefined ? -1 : componentSource.indexOf(`'${value}'`)
  return {
    default: defaultTitle.test(title ?? '') ? 0 : 1,
    source: index === -1 ? Number.POSITIVE_INFINITY : index,
  }
}

function rankUnits(units, isRoot, componentSource) {
  const ranks = units.map((unit) => {
    const baselineIndex =
      isRoot && unit.kind === 'test' ? baselinePatterns.findIndex((pattern) => pattern.test(unit.title ?? '')) : -1
    if (baselineIndex >= 0) {
      return { characteristic: 'Baseline', default: 0, rank: baselineIndex - baselineTitles.length, source: 0 }
    }

    const characteristic = classifyUnit(unit)
    return characteristic
      ? {
          characteristic,
          rank: characteristics.indexOf(characteristic),
          ...withinCharacteristic(unit.title, componentSource),
        }
      : undefined
  })

  // An unclassified unit stays with the unit before it, or with the one after it at the start.
  for (let index = 0; index < ranks.length; index++) {
    if (ranks[index]) continue
    const previous = ranks.slice(0, index).findLast(Boolean)
    const next = ranks.slice(index + 1).find(Boolean)
    const neighbour = previous ?? next
    ranks[index] = {
      characteristic: undefined,
      default: neighbour?.default ?? 1,
      rank: neighbour ? Math.max(neighbour.rank, 0) : characteristics.length,
      source: neighbour?.source ?? Number.POSITIVE_INFINITY,
    }
  }

  return ranks
}

function leadingText(sourceText, statement) {
  const comments = ts.getLeadingCommentRanges(sourceText, statement.pos) ?? []
  return comments.map((comment) => sourceText.slice(comment.pos, comment.end))
}

function applyEdits(text, edits, offset = 0) {
  return edits
    .toSorted((a, b) => b.start - a.start)
    .reduce((result, edit) => result.slice(0, edit.start - offset) + edit.text + result.slice(edit.end - offset), text)
}

// Includes the reordering already done inside the statement, such as in a nested describe.
function statementText(sourceText, statement, indent, edits) {
  const comments = leadingText(sourceText, statement)
  const start = statement.getStart()
  const inner = edits.filter((edit) => edit.start >= start && edit.end <= statement.getEnd())
  return [...comments, applyEdits(statement.getText(), inner, start)].join(`\n${indent}`)
}

function reorderBlock(sourceText, block, isRoot, report, path, componentSource) {
  const statements = [...block.statements]
  const units = statements.map(toUnit)
  const firstUnitIndex = units.findIndex(Boolean)
  if (firstUnitIndex === -1) return []

  const edits = []

  for (const unit of units) {
    if (unit?.kind !== 'describe') continue
    const body = describeBody(unit.statement.expression)
    if (body) edits.push(...reorderBlock(sourceText, body, false, report, `${path} › ${unit.title}`, componentSource))
  }

  const setupAfterTests = statements.slice(firstUnitIndex).some((_, index) => !units[firstUnitIndex + index])
  if (setupAfterTests) {
    report.skipped.push(`${path}: set-up code between the tests`)
    return edits
  }

  const testUnits = units.slice(firstUnitIndex)
  const ranks = rankUnits(testUnits, isRoot, componentSource)
  for (const [index, unit] of testUnits.entries()) {
    report.units.push({ title: unit.title, characteristic: ranks[index].characteristic, path })
  }

  const order = testUnits
    .map((_, index) => index)
    .sort(
      (a, b) =>
        ranks[a].rank - ranks[b].rank ||
        ranks[a].default - ranks[b].default ||
        (ranks[a].source === ranks[b].source ? 0 : ranks[a].source < ranks[b].source ? -1 : 1) ||
        a - b,
    )
  if (order.every((value, index) => value === index)) return edits

  const first = testUnits[0].statement
  const last = testUnits.at(-1).statement
  const indent = sourceText.slice(sourceText.lastIndexOf('\n', first.getStart()) + 1, first.getStart())
  const start = (ts.getLeadingCommentRanges(sourceText, first.pos) ?? [])[0]?.pos ?? first.getStart()
  const text = order
    .map((index) => statementText(sourceText, testUnits[index].statement, indent, edits))
    .join(`\n\n${indent}`)

  return [
    ...edits.filter((edit) => edit.end <= start || edit.start >= last.getEnd()),
    { end: last.getEnd(), start, text },
  ]
}

function testSources(sourceFile) {
  const sources = []
  const visit = (node) => {
    if (ts.isCallExpression(node) && testFunctions.has(calleeRoot(node))) sources.push(node.getText())
    ts.forEachChild(node, visit)
  }
  visit(sourceFile)
  return sources.sort()
}

function parse(fileName, text) {
  return ts.createSourceFile(fileName, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
}

export function reorder(fileName, sourceText) {
  const result = reorderOnce(fileName, sourceText)
  if (reorderOnce(fileName, result.text).text !== result.text) {
    throw new Error(`${fileName}: a second run would reorder the tests again`)
  }
  return result
}

function readComponentSource(fileName) {
  const base = fileName.replace(/\.test\.tsx?$/, '')
  for (const extension of ['.tsx', '.ts']) {
    try {
      return readFileSync(base + extension, 'utf8')
    } catch {
      continue
    }
  }
  return ''
}

function reorderOnce(fileName, sourceText) {
  const report = { skipped: [], units: [] }
  const sourceFile = parse(fileName, sourceText)
  const rootDescribes = sourceFile.statements.filter(
    (statement) => isCall(statement) && calleeRoot(statement.expression) === 'describe',
  )

  const hasBaseline = (call) =>
    describeBody(call)?.statements.some((statement) => baselineTitles.includes(toUnit(statement)?.title))
  if (rootDescribes.length !== 1 || !hasBaseline(rootDescribes[0].expression)) {
    return { report, text: sourceText }
  }

  const call = rootDescribes[0].expression
  const edits = reorderBlock(sourceText, describeBody(call), true, report, titleOf(call), readComponentSource(fileName))
  const text = applyEdits(sourceText, edits)

  const before = testSources(sourceFile)
  const after = testSources(parse(fileName, text))
  if (before.length !== after.length || before.some((source, index) => source !== after[index])) {
    throw new Error(`${fileName}: the tests changed while reordering`)
  }

  return { report, text }
}

function findTestFiles(directory) {
  return readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.test\.tsx?$/.test(entry.name))
    .map((entry) => join(entry.parentPath, entry.name))
    .sort()
}

function main() {
  const { values } = parseArgs({
    options: {
      'dry-run': { default: false, type: 'boolean' },
      unclassified: { default: false, type: 'boolean' },
    },
  })

  const directory = join(import.meta.dirname, '../packages/react/src')
  const changed = []
  const skipped = []
  const unclassified = []
  let total = 0

  for (const file of findTestFiles(directory)) {
    const sourceText = readFileSync(file, 'utf8')
    const { report, text } = reorder(file, sourceText)
    const name = relative(directory, file)
    total += report.units.length
    skipped.push(...report.skipped.map((reason) => `${name}: ${reason}`))
    unclassified.push(
      ...report.units.filter((unit) => !unit.characteristic).map((unit) => `${name}: ${unit.path} › ${unit.title}`),
    )

    if (text === sourceText) continue
    changed.push(name)
    if (!values['dry-run']) writeFileSync(file, text)
  }

  console.log(`${values['dry-run'] ? 'Would reorder' : 'Reordered'} ${changed.length} files.`)
  console.log(`${unclassified.length} of ${total} tests matched no characteristic and stayed with their neighbour.`)
  if (values.unclassified) console.log(unclassified.join('\n'))
  if (skipped.length) console.log(`Skipped:\n${skipped.join('\n')}`)
}

if (import.meta.main) main()
