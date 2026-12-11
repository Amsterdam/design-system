/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { ariaRoleForTag } from '../common/accessibility'
import { Grid, gridGaps } from './Grid'
import { gridSubgridTags } from './GridSubgrid'

describe('Grid.Subgrid', () => {
  it('renders', () => {
    const { container } = render(<Grid.Subgrid />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<Grid.Subgrid />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-grid__subgrid')
  })

  it('renders an extra class name', () => {
    const { container } = render(<Grid.Subgrid className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-grid__subgrid extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLElement>()

    const { container } = render(<Grid.Subgrid ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<Grid.Subgrid aria-hidden={false} data-test="data-test" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  gridSubgridTags.forEach((tag) => {
    it(`renders a ${tag} element for as ‘${tag}’`, () => {
      const { container } = render(
        <Grid.Subgrid aria-label={tag === 'section' ? 'Accessible name' : undefined} as={tag} />,
      )

      const component = tag === 'div' ? container.querySelector(tag) : screen.getByRole(ariaRoleForTag[tag])

      expect(component).toBeInTheDocument()
    })
  })

  it('renders no column or row class names by default', () => {
    const { container } = render(<Grid.Subgrid />)

    expect(container.querySelector('[class*="ams-grid__subgrid--span"]')).not.toBeInTheDocument()
    expect(container.querySelector('[class*="ams-grid__subgrid--start"]')).not.toBeInTheDocument()
    expect(container.querySelector('[class*="ams-grid__subgrid--row-span"]')).not.toBeInTheDocument()
    expect(container.querySelector('[class*="ams-grid__subgrid--row-start"]')).not.toBeInTheDocument()
  })

  it('renders the class name for span ‘all’', () => {
    const { container } = render(<Grid.Subgrid span="all" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-grid__subgrid--span-all')
  })

  it('renders the class names for a number span and start', () => {
    const { container } = render(<Grid.Subgrid span={9} start={4} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-grid__subgrid--span-9 ams-grid__subgrid--start-4')
  })

  it('renders the class names for an object span and start', () => {
    const { container } = render(
      <Grid.Subgrid span={{ narrow: 4, medium: 6, wide: 9 }} start={{ narrow: 1, medium: 3, wide: 4 }} />,
    )

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass(
      'ams-grid__subgrid--span-4 ams-grid__subgrid--span-6-medium ams-grid__subgrid--span-9-wide ams-grid__subgrid--start-1 ams-grid__subgrid--start-3-medium ams-grid__subgrid--start-4-wide',
    )
  })

  it('renders the class name for a number rowSpan', () => {
    const { container } = render(<Grid.Subgrid rowSpan={2} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-grid__subgrid--row-span-2')
  })

  it('renders the class name for a number rowStart', () => {
    const { container } = render(<Grid.Subgrid rowStart={2} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-grid__subgrid--row-start-2')
  })

  it('renders the class names for an object rowSpan and rowStart', () => {
    const { container } = render(
      <Grid.Subgrid rowSpan={{ narrow: 1, medium: 2, wide: 3 }} rowStart={{ narrow: 2, medium: 3, wide: 4 }} />,
    )

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass(
      'ams-grid__subgrid--row-span-1 ams-grid__subgrid--row-span-2-medium ams-grid__subgrid--row-span-3-wide ams-grid__subgrid--row-start-2 ams-grid__subgrid--row-start-3-medium ams-grid__subgrid--row-start-4-wide',
    )
  })

  gridGaps.forEach((gap) => {
    it(`renders the class name for gapVertical ‘${gap}’`, () => {
      const { container } = render(<Grid.Subgrid gapVertical={gap} />)

      const component = container.querySelector(':only-child')

      expect(component).toHaveClass(`ams-grid__subgrid--gap-vertical--${gap}`)
    })
  })
})
