/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import type { GridCellAppearance } from './GridCell'

import { ariaRoleForTag } from '../common/accessibility'
import { Grid } from './Grid'
import { gridCellAppearances, gridCellTags } from './GridCell'

describe('Grid.Cell', () => {
  it('renders', () => {
    const { container } = render(<Grid.Cell />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<Grid.Cell />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-grid__cell')
  })

  it('renders an extra class name', () => {
    const { container } = render(<Grid.Cell className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-grid__cell extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLElement>()

    const { container } = render(<Grid.Cell ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<Grid.Cell aria-hidden="false" data-test="data-test" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  gridCellTags.forEach((tag) => {
    it(`renders a ${tag} element for as ‘${tag}’`, () => {
      const cell = <Grid.Cell aria-label={tag === 'section' ? 'Accessible name' : undefined} as={tag} />

      // A list item only takes its role inside a list.
      const { container } = render(tag === 'li' ? <ul>{cell}</ul> : cell)

      const component = tag === 'div' ? container.querySelector(tag) : screen.getByRole(ariaRoleForTag[tag])

      expect(component).toBeInTheDocument()
    })
  })

  it('renders no column class names by default', () => {
    const { container } = render(<Grid.Cell />)

    const elementWithSpanClass = container.querySelector('[class*="ams-grid__cell--span"]')
    const elementWithStartClass = container.querySelector('[class*="ams-grid__cell--start"]')

    expect(elementWithSpanClass).not.toBeInTheDocument()
    expect(elementWithStartClass).not.toBeInTheDocument()
  })

  it('renders no rowSpan class name by default', () => {
    const { container } = render(<Grid.Cell />)

    const elementWithRowSpanClass = container.querySelector('[class*="ams-grid__cell--row-span"]')

    expect(elementWithRowSpanClass).not.toBeInTheDocument()
  })

  it('renders no rowStart class name by default', () => {
    const { container } = render(<Grid.Cell />)

    const elementWithRowStartClass = container.querySelector('[class*="ams-grid__cell--row-start"]')

    expect(elementWithRowStartClass).not.toBeInTheDocument()
  })

  it('renders the class name for span ‘all’', () => {
    const { container } = render(<Grid.Cell span="all" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-grid__cell--span-all')
  })

  gridCellAppearances.forEach((appearance: GridCellAppearance) => {
    it(`renders the class name for appearance ‘${appearance}’`, () => {
      const { container } = render(<Grid.Cell appearance={appearance} />)

      const component = container.querySelector(':only-child')

      expect(component).toHaveClass(`ams-grid__cell--${appearance}`)
    })
  })

  it('renders the class names for a number start and span', () => {
    const { container } = render(<Grid.Cell span={4} start={2} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-grid__cell--span-4 ams-grid__cell--start-2')
  })

  it('renders the class names for a number start', () => {
    const { container } = render(<Grid.Cell span={8} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-grid__cell--span-8')
  })

  it('renders the class names for a number span', () => {
    const { container } = render(<Grid.Cell start={6} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-grid__cell--start-6')
  })

  it('renders the class names for a number span and an object start', () => {
    const { container } = render(<Grid.Cell span={8} start={{ narrow: 2, medium: 4, wide: 6 }} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass(
      'ams-grid__cell--span-8 ams-grid__cell--start-2 ams-grid__cell--start-4-medium ams-grid__cell--start-6-wide',
    )
  })

  it('renders the class names for an object span and a number start', () => {
    const { container } = render(<Grid.Cell span={{ narrow: 3, medium: 5, wide: 7 }} start={2} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass(
      'ams-grid__cell--span-3 ams-grid__cell--span-5-medium ams-grid__cell--span-7-wide ams-grid__cell--start-2',
    )
  })

  it('renders the class names for an object span and start', () => {
    const { container } = render(
      <Grid.Cell span={{ narrow: 2, medium: 4, wide: 6 }} start={{ narrow: 1, medium: 3, wide: 5 }} />,
    )

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass(
      'ams-grid__cell--span-2 ams-grid__cell--span-4-medium ams-grid__cell--span-6-wide ams-grid__cell--start-1 ams-grid__cell--start-3-medium ams-grid__cell--start-5-wide',
    )
  })

  it('renders the class name for a number rowSpan', () => {
    const { container } = render(<Grid.Cell rowSpan={2} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-grid__cell--row-span-2')
  })

  it('renders the class names for an object rowSpan', () => {
    const { container } = render(<Grid.Cell rowSpan={{ narrow: 1, medium: 3, wide: 4 }} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass(
      'ams-grid__cell--row-span-1 ams-grid__cell--row-span-3-medium ams-grid__cell--row-span-4-wide',
    )
  })

  it('renders the class name for a number rowStart', () => {
    const { container } = render(<Grid.Cell rowStart={2} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-grid__cell--row-start-2')
  })

  it('renders the class names for an object rowStart', () => {
    const { container } = render(<Grid.Cell rowStart={{ narrow: 1, medium: 3, wide: 4 }} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass(
      'ams-grid__cell--row-start-1 ams-grid__cell--row-start-3-medium ams-grid__cell--row-start-4-wide',
    )
  })
})
