/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { AnchorHTMLAttributes } from 'react'

import { SearchIcon } from '@amsterdam/design-system-react-icons'
import { render, screen } from '@testing-library/react'
import { createRef, forwardRef } from 'react'
import { describe, expect, it } from 'vitest'

import { PageHeaderMenuLink } from './PageHeaderMenuLink'

describe('PageHeader.MenuLink', () => {
  it('renders', () => {
    render(<PageHeaderMenuLink href="/" />)

    const component = screen.getByRole('listitem')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<PageHeaderMenuLink href="/" />)

    const item = screen.getByRole('listitem')

    expect(item).toHaveClass('ams-page-header__menu-item')

    const link = screen.getByRole('link')

    expect(link).toHaveClass('ams-page-header__menu-link')
  })

  it('renders an extra class name', () => {
    render(<PageHeaderMenuLink className="extra" href="/" />)

    const component = screen.getByRole('link')

    expect(component).toHaveClass('ams-page-header__menu-link extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLAnchorElement>()

    render(<PageHeaderMenuLink href="/" ref={ref} />)

    const component = screen.getByRole('link')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<PageHeaderMenuLink aria-hidden="false" data-test="data-test" href="/" id="id" />)

    const component = screen.getByRole('link')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders no fixed class name by default', () => {
    render(<PageHeaderMenuLink href="/" />)

    const component = screen.getByRole('listitem')

    expect(component).not.toHaveClass('ams-page-header__menu-item--fixed')
  })

  it('renders the class name when fixed', () => {
    render(<PageHeaderMenuLink fixed href="/" />)

    const component = screen.getByRole('listitem')

    expect(component).toHaveClass('ams-page-header__menu-item--fixed')
  })

  it('renders a custom link component', () => {
    const CustomLink = ({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => (
      <a {...props} data-custom="true">
        {children}
      </a>
    )

    render(<PageHeaderMenuLink href="/test" linkComponent={CustomLink} />)

    const component = screen.getByRole('link')

    expect(component).toHaveAttribute('data-custom', 'true')
    expect(component).toHaveAttribute('href', '/test')
    expect(component).toHaveClass('ams-page-header__menu-link')
  })

  it('forwards the ref to an intrinsic link component', () => {
    const ref = createRef<HTMLAnchorElement>()

    render(<PageHeaderMenuLink href="/test" linkComponent="a" ref={ref} />)

    expect(ref.current).toBe(screen.getByRole('link'))
  })

  it('does not forward the ref to a custom link component', () => {
    const ref = createRef<HTMLAnchorElement>()
    const CustomLink = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement>>(
      function CustomLink(props, customRef) {
        return <a {...props} ref={customRef} />
      },
    )

    render(<PageHeaderMenuLink href="/test" linkComponent={CustomLink} ref={ref} />)

    expect(ref.current).toBeNull()
  })

  it('renders no icon by default', () => {
    render(<PageHeaderMenuLink href="/" />)

    const component = screen.getByRole('listitem')
    const icon = component.querySelector('.ams-icon')

    expect(icon).not.toBeInTheDocument()
  })

  it('renders an icon', () => {
    render(<PageHeaderMenuLink icon={SearchIcon} />)

    const component = screen.getByRole('listitem')
    const icon = component.querySelector('svg')

    expect(icon).toBeInTheDocument()
  })

  it('renders the href', () => {
    render(<PageHeaderMenuLink href="/" />)

    const component = screen.getByRole('link')

    expect(component).toHaveAttribute('href', '/')
  })
})
