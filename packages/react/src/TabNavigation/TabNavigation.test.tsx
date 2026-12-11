/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { TabNavigation } from './TabNavigation'

describe('TabNavigation', () => {
  it('renders', () => {
    render(<TabNavigation />)

    const component = screen.getByRole('navigation')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<TabNavigation />)

    const component = screen.getByRole('navigation')

    expect(component).toHaveClass('ams-tab-navigation')
  })

  it('renders an extra class name', () => {
    render(<TabNavigation className="extra" />)

    const component = screen.getByRole('navigation')

    expect(component).toHaveClass('ams-tab-navigation extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLElement>()

    const { container } = render(<TabNavigation ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<TabNavigation aria-hidden={false} data-test="data-test" id="id" />)

    const component = screen.getByRole('navigation')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders no orientation class name for orientation ‘horizontal’', () => {
    render(<TabNavigation orientation="horizontal" />)

    const component = screen.getByRole('navigation')

    expect(component).not.toHaveClass('ams-tab-navigation--vertical')
  })

  it('renders the class name for orientation ‘vertical’', () => {
    render(<TabNavigation orientation="vertical" />)

    const component = screen.getByRole('navigation')

    expect(component).toHaveClass('ams-tab-navigation--vertical')
  })

  it('renders its children', () => {
    render(
      <TabNavigation>
        <TabNavigation.List>
          <TabNavigation.Link href="/one">One</TabNavigation.Link>
          <TabNavigation.Link href="/two">Two</TabNavigation.Link>
        </TabNavigation.List>
      </TabNavigation>,
    )

    const navigation = screen.getByRole('navigation')
    const links = screen.getAllByRole('link')

    expect(navigation).toBeInTheDocument()
    expect(links).toHaveLength(2)
  })

  it('labels the navigation with a default accessibleName', () => {
    render(<TabNavigation />)

    const component = screen.getByRole('navigation', { name: 'Navigatie' })

    expect(component).toBeInTheDocument()
  })

  it('labels the navigation with a custom accessibleName', () => {
    render(<TabNavigation accessibleName="Test accessible name" />)

    const component = screen.getByRole('navigation', { name: 'Test accessible name' })

    expect(component).toBeInTheDocument()
  })

  it('uses a custom accessibleNameId for the accessible name', () => {
    render(<TabNavigation accessibleNameId="test-accessible-name-id" />)

    const component = screen.getByRole('navigation', { name: 'Navigatie' })

    expect(component).toHaveAttribute('aria-labelledby', 'test-accessible-name-id')
  })

  it('renders the default accessibleName as visually hidden text', () => {
    render(<TabNavigation />)

    const component = screen.getByText('Navigatie')

    expect(component).toHaveClass('ams-visually-hidden')
  })
})
