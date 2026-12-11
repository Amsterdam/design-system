/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { basename, join, relative } from 'node:path'

import { baselinePatterns, reorder } from './reorder-unit-tests.mjs'

const require = createRequire(import.meta.url)
const ts = require('typescript')

const sourceDirectory = join(import.meta.dirname, '../packages/react/src')
const testFunctions = new Set(['it', 'test'])

const parse = (fileName, text) => ts.createSourceFile(fileName, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)

const calleeRoot = (call) => {
  let callee = call.expression
  while (ts.isPropertyAccessExpression(callee)) callee = callee.expression
  return ts.isIdentifier(callee) ? callee.text : undefined
}

const titleOf = (call) => {
  const argument = call.arguments[0]
  return argument && ts.isStringLiteralLike(argument) ? argument.text : undefined
}

const bodyOf = (call) => {
  const callback = call.arguments[1]
  return callback && (ts.isArrowFunction(callback) || ts.isFunctionExpression(callback)) && ts.isBlock(callback.body)
    ? callback.body
    : undefined
}

const allTitles = (sourceFile) => {
  const titles = []
  const visit = (node) => {
    if (ts.isCallExpression(node)) {
      const root = calleeRoot(node)
      if (testFunctions.has(root) || root === 'describe') titles.push(titleOf(node))
    }
    ts.forEachChild(node, visit)
  }
  visit(sourceFile)
  return titles.filter((title) => title !== undefined)
}

/**
 * Checks the rules of the unit test guide that ESLint cannot see.
 * Returns a list of messages, empty when the file follows the guide.
 */
export function checkTestFile({ componentSource = '', fileName, requiresBaseline = false, sourceText }) {
  const messages = []
  const sourceFile = parse(fileName, sourceText)

  const rootDescribes = sourceFile.statements.filter(
    (statement) =>
      ts.isExpressionStatement(statement) &&
      ts.isCallExpression(statement.expression) &&
      calleeRoot(statement.expression) === 'describe',
  )

  const displayName = componentSource.match(/\.displayName\s*=\s*'([^']+)'/)?.[1]

  if (displayName || requiresBaseline) {
    if (rootDescribes.length !== 1) {
      messages.push(`has ${rootDescribes.length} root describe blocks, but a component has one`)
      return messages
    }
    if (titleOf(rootDescribes[0].expression) !== displayName) {
      messages.push(
        `has the root describe ‘${titleOf(rootDescribes[0].expression)}’, but the guide asks for ‘${displayName}’`,
      )
    }
  } else if (rootDescribes.length === 1) {
    const subject = basename(fileName).split('.test.')[0]
    if (titleOf(rootDescribes[0].expression) !== subject) {
      messages.push(
        `has the root describe ‘${titleOf(rootDescribes[0].expression)}’, but the guide asks for ‘${subject}’`,
      )
    }
  }

  const root = rootDescribes[0]?.expression

  if (requiresBaseline) {
    const titles = (bodyOf(root)?.statements ?? [])
      .filter((statement) => ts.isExpressionStatement(statement) && ts.isCallExpression(statement.expression))
      .filter((statement) => testFunctions.has(calleeRoot(statement.expression)))
      .map((statement) => titleOf(statement.expression))

    for (const pattern of baselinePatterns) {
      if (!titles.some((title) => title !== undefined && pattern.test(title))) {
        messages.push(`lacks the baseline test matching ${pattern}`)
      }
    }
  }

  for (const title of allTitles(sourceFile)) {
    if (/['"]/.test(title)) messages.push(`has the title ‘${title}’, which uses a straight quote instead of ‘ ’ or ’`)
  }

  const { report, text } = reorder(fileName, sourceText)
  if (text !== sourceText) {
    messages.push('is not in the order of the guide, run node scripts/reorder-unit-tests.mjs')
  }
  for (const reason of report.skipped) {
    messages.push(`cannot be checked for order (${reason}): move the set-up code above the first test`)
  }

  return messages
}

const findFiles = (directory, pattern) =>
  readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && pattern.test(entry.name))
    .map((entry) => join(entry.parentPath, entry.name))
    .sort()

const readIfExists = (path) => (existsSync(path) ? readFileSync(path, 'utf8') : '')

/** The components that the guide gives the baseline: exported from the package, or attached to an exported one. */
export function findBaselineComponents(directory = sourceDirectory) {
  const exported = new Set()
  for (const barrel of findFiles(directory, /^index\.ts$/)) {
    for (const [, names] of readFileSync(barrel, 'utf8').matchAll(/^export \{([^}]*)\} from/gm)) {
      names.split(',').forEach((name) => exported.add(name.trim()))
    }
  }

  const baseline = new Set(exported)
  for (const file of findFiles(directory, /\.tsx$/)) {
    if (/\.test\.tsx$/.test(file)) continue
    const text = readFileSync(file, 'utf8')
    for (const [, attached] of text.matchAll(/Object\.assign\(\s*\w+,\s*\{([^}]*)\}/g)) {
      for (const [, value] of attached.matchAll(/:\s*(\w+)/g)) baseline.add(value)
    }
  }

  return { baseline, exported }
}

/** The components that need a test file but have none. */
export function findMissingTestFiles(names, directory = sourceDirectory) {
  const files = new Set(findFiles(directory, /\.tsx$/).map((file) => basename(file)))
  return [...names]
    .filter((name) => files.has(`${name}.tsx`) && !files.has(`${name}.test.tsx`))
    .map((name) => `${name} has no ${name}.test.tsx`)
}

export function checkAll(directory = sourceDirectory) {
  const { baseline } = findBaselineComponents(directory)
  const problems = []

  for (const file of findFiles(directory, /\.test\.tsx?$/)) {
    const base = file.replace(/\.test\.tsx?$/, '')
    const name = basename(base)
    const componentSource = readIfExists(`${base}.tsx`) || readIfExists(`${base}.ts`)
    const messages = checkTestFile({
      componentSource,
      fileName: file,
      requiresBaseline: baseline.has(name),
      sourceText: readFileSync(file, 'utf8'),
    })
    problems.push(...messages.map((message) => `${relative(directory, file)} ${message}`))
  }

  problems.push(...findMissingTestFiles(baseline, directory))

  return problems
}

if (import.meta.main) {
  const problems = checkAll()
  if (problems.length) {
    console.error(
      `${problems.length} problems in the unit tests:\n${problems.map((problem) => `- ${problem}`).join('\n')}`,
    )
    process.exit(1)
  }
  console.log('The unit tests follow the guide.')
}
