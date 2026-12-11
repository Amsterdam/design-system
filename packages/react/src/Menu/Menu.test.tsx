/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { Menu } from './Menu'

describe('Menu', () => {
  it('renders', () => {
    const { container } = render(<Menu />)

    const component = container.querySelector(':only-child')
    const list = screen.getByRole('list')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
    expect(component).toContainElement(list)
  })

  it('renders the design system class name', () => {
    const { container } = render(<Menu />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-menu')
  })

  it('renders an extra class name', () => {
    const { container } = render(<Menu className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-menu extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLElement>()

    const { container } = render(<Menu ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<Menu aria-hidden="false" data-test="data-test" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders a div element by default', () => {
    const { container } = render(<Menu />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInstanceOf(HTMLDivElement)
  })

  it('renders a nav element when inWideWindow', () => {
    render(<Menu inWideWindow />)

    const component = screen.getByRole('navigation')

    expect(component).toBeInTheDocument()
  })

  it('renders the class name when inWideWindow', () => {
    const { container } = render(<Menu inWideWindow />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-menu--in-wide-window')
  })

  it('labels the navigation with a default accessibleName', () => {
    render(<Menu inWideWindow />)

    const component = screen.getByRole('navigation', { name: 'Hoofdmenu' })

    expect(component).toBeInTheDocument()
  })

  it('labels the navigation with a custom accessibleName', () => {
    render(<Menu accessibleName="Custom accessible name" inWideWindow />)

    const component = screen.getByRole('navigation', { name: 'Custom accessible name' })

    expect(component).toBeInTheDocument()
  })

  it('does not label the navigation with accessibleName unless inWideWindow', () => {
    render(<Menu accessibleName="Custom accessible name" />)

    const component = screen.queryByRole('navigation', { name: 'Custom accessible name' })

    expect(component).not.toBeInTheDocument()
  })

  it('omits aria-labelledby without inWideWindow', () => {
    const { container } = render(<Menu />)

    const component = container.querySelector(':only-child')

    expect(component).not.toHaveAttribute('aria-labelledby')
  })

  it('renders the accessibleName as visually hidden text when inWideWindow', () => {
    render(<Menu accessibleName="Custom accessible name" inWideWindow />)

    const component = screen.getByRole('heading', { name: 'Custom accessible name' })

    expect(component).toHaveClass('ams-visually-hidden')
  })

  it('does not render the accessibleName without inWideWindow', () => {
    render(<Menu accessibleName="Custom accessible name" />)

    const component = screen.queryByText('Custom accessible name')

    expect(component).not.toBeInTheDocument()
  })
})
