/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { Breadcrumb } from './Breadcrumb'

describe('Breadcrumb', () => {
  it('renders', () => {
    render(<Breadcrumb />)

    const component = screen.getByRole('navigation')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<Breadcrumb />)

    const component = screen.getByRole('navigation')

    expect(component).toHaveClass('ams-breadcrumb')
  })

  it('renders an extra class name', () => {
    render(<Breadcrumb className="extra" />)

    const component = screen.getByRole('navigation')

    expect(component).toHaveClass('ams-breadcrumb extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLElement>()

    const { container } = render(
      <Breadcrumb ref={ref}>
        <Breadcrumb.Link href="/link-1">Valid Link</Breadcrumb.Link>
      </Breadcrumb>,
    )

    const breadcrumb = container.querySelector(':only-child')

    expect(ref.current).toBe(breadcrumb)
  })

  it('passes additional props', () => {
    render(<Breadcrumb aria-hidden={false} data-test="data-test" id="id" />)

    const component = screen.getByRole('navigation')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders its links', () => {
    const breadcrumbLinks = [
      { href: '/link-1', label: 'Link 1' },
      { href: '/link-2', label: 'Link 2' },
      { href: '/link-3', label: 'Link 3' },
    ]

    const { container } = render(
      <Breadcrumb>
        {breadcrumbLinks.map((link) => (
          <Breadcrumb.Link href={link.href} key={link.label}>
            {link.label}
          </Breadcrumb.Link>
        ))}
      </Breadcrumb>,
    )

    const breadcrumb = screen.getByRole('navigation')
    const breadcrumbs = container.querySelectorAll('.ams-breadcrumb__item')

    expect(breadcrumb).toBeInTheDocument()
    expect(breadcrumbs.length).toBe(3)
  })

  it('labels the navigation with a default accessibleName', () => {
    render(<Breadcrumb />)

    const component = screen.getByRole('navigation', { name: 'Kruimelpad' })

    expect(component).toBeInTheDocument()
  })

  it('labels the navigation with a custom accessibleName', () => {
    render(<Breadcrumb accessibleName="Test accessible name" />)

    const component = screen.getByRole('navigation', { name: 'Test accessible name' })

    expect(component).toBeInTheDocument()
  })

  it('uses a custom accessibleNameId for the accessible name', () => {
    render(<Breadcrumb accessibleNameId="test-accessible-name-id" />)

    const component = screen.getByRole('navigation', { name: 'Kruimelpad' })

    expect(component).toHaveAttribute('aria-labelledby', 'test-accessible-name-id')
  })

  it('renders the default accessibleName as visually hidden text', () => {
    render(<Breadcrumb />)

    const component = screen.getByText('Kruimelpad')

    expect(component).toHaveClass('ams-visually-hidden')
  })
})
