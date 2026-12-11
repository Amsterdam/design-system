/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { ariaRoleForTag } from '../common/accessibility'
import { Breakout } from './Breakout'
import { breakoutCellTags } from './BreakoutCell'

describe('Breakout.Cell', () => {
  it('renders', () => {
    const { container } = render(<Breakout.Cell />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<Breakout.Cell />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-breakout__cell')
  })

  it('renders an extra class name', () => {
    const { container } = render(<Breakout.Cell className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-breakout__cell extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()

    const { container } = render(<Breakout.Cell ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<Breakout.Cell aria-hidden={false} data-test="data-test" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  breakoutCellTags.forEach((tag) => {
    it(`renders a ${tag} element for as ‘${tag}’`, () => {
      const { container } = render(
        <Breakout.Cell aria-label={tag === 'section' ? 'Accessible name' : undefined} as={tag} />,
      )

      const component = tag === 'div' ? container.querySelector(tag) : screen.getByRole(ariaRoleForTag[tag])

      expect(component).toBeInTheDocument()
    })
  })

  it('renders no column or row class names by default', () => {
    const { container } = render(<Breakout.Cell />)

    const elementWithColSpanClass = container.querySelector('[class*="ams-breakout__cell--col-span"]')
    const elementWithColStartClass = container.querySelector('[class*="ams-breakout__cell--col-start"]')
    const elementWithRowSpanClass = container.querySelector('[class*="ams-breakout__cell--row-span"]')
    const elementWithRowStartClass = container.querySelector('[class*="ams-breakout__cell--row-start"]')

    expect(elementWithColSpanClass).not.toBeInTheDocument()
    expect(elementWithColStartClass).not.toBeInTheDocument()
    expect(elementWithRowSpanClass).not.toBeInTheDocument()
    expect(elementWithRowStartClass).not.toBeInTheDocument()
  })

  it('renders the class names for a number colStart and colSpan', () => {
    const { container } = render(<Breakout.Cell colSpan={4} colStart={2} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-breakout__cell--col-span-4 ams-breakout__cell--col-start-2')
  })

  it('renders the class names for a number colStart', () => {
    const { container } = render(<Breakout.Cell colSpan={8} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-breakout__cell--col-span-8')
  })

  it('renders the class names for a number colSpan', () => {
    const { container } = render(<Breakout.Cell colStart={6} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-breakout__cell--col-start-6')
  })

  it('renders the class names for a number colSpan and an object colStart', () => {
    const { container } = render(<Breakout.Cell colSpan={8} colStart={{ narrow: 2, medium: 4, wide: 6 }} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass(
      'ams-breakout__cell--col-span-8 ams-breakout__cell--col-start-2 ams-breakout__cell--col-start-4-medium ams-breakout__cell--col-start-6-wide',
    )
  })

  it('renders the class names for an object colSpan and a number colStart', () => {
    const { container } = render(<Breakout.Cell colSpan={{ narrow: 3, medium: 5, wide: 7 }} colStart={2} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass(
      'ams-breakout__cell--col-span-3 ams-breakout__cell--col-span-5-medium ams-breakout__cell--col-span-7-wide ams-breakout__cell--col-start-2',
    )
  })

  it('renders the class names for an object colSpan and colStart', () => {
    const { container } = render(
      <Breakout.Cell colSpan={{ narrow: 2, medium: 4, wide: 6 }} colStart={{ narrow: 1, medium: 3, wide: 5 }} />,
    )

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass(
      'ams-breakout__cell--col-span-2 ams-breakout__cell--col-span-4-medium ams-breakout__cell--col-span-6-wide ams-breakout__cell--col-start-1 ams-breakout__cell--col-start-3-medium ams-breakout__cell--col-start-5-wide',
    )
  })

  it('renders the class name for colSpan ‘all’', () => {
    const { container } = render(<Breakout.Cell colSpan="all" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-breakout__cell--col-span-all')
  })

  it('renders the class names for a number rowStart and rowSpan', () => {
    const { container } = render(<Breakout.Cell rowSpan={3} rowStart={2} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-breakout__cell--row-span-3 ams-breakout__cell--row-start-2')
  })

  it('renders the class names for a number rowStart', () => {
    const { container } = render(<Breakout.Cell rowStart={4} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-breakout__cell--row-start-4')
  })

  it('renders the class names for a number rowSpan', () => {
    const { container } = render(<Breakout.Cell rowSpan={2} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-breakout__cell--row-span-2')
  })

  it('renders the class names for a number rowSpan and an object rowStart', () => {
    const { container } = render(<Breakout.Cell rowSpan={3} rowStart={{ narrow: 1, medium: 2, wide: 3 }} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass(
      'ams-breakout__cell--row-span-3 ams-breakout__cell--row-start-1 ams-breakout__cell--row-start-2-medium ams-breakout__cell--row-start-3-wide',
    )
  })

  it('renders the class names for an object rowSpan and a number rowStart', () => {
    const { container } = render(<Breakout.Cell rowSpan={{ narrow: 2, medium: 3, wide: 4 }} rowStart={1} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass(
      'ams-breakout__cell--row-span-2 ams-breakout__cell--row-span-3-medium ams-breakout__cell--row-span-4-wide ams-breakout__cell--row-start-1',
    )
  })

  it('renders the class names for an object rowSpan and rowStart', () => {
    const { container } = render(
      <Breakout.Cell rowSpan={{ narrow: 2, medium: 3, wide: 4 }} rowStart={{ narrow: 1, medium: 2, wide: 3 }} />,
    )

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass(
      'ams-breakout__cell--row-span-2 ams-breakout__cell--row-span-3-medium ams-breakout__cell--row-span-4-wide ams-breakout__cell--row-start-1 ams-breakout__cell--row-start-2-medium ams-breakout__cell--row-start-3-wide',
    )
  })

  it('renders the class name for has ‘figure’', () => {
    const { container } = render(<Breakout.Cell has="figure" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass(`ams-breakout__cell--has-figure`)
  })

  it('renders the class name for has ‘spotlight’', () => {
    const { container } = render(<Breakout.Cell colSpan="all" has="spotlight" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass(`ams-breakout__cell--has-spotlight`)
  })
})
