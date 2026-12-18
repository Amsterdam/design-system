/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { AnchorHTMLAttributes } from 'react'

import { render, screen } from '@testing-library/react'
import { createRef, forwardRef } from 'react'
import { describe, expect, it } from 'vitest'

import { TabNavigationLink } from './TabNavigationLink'

const TestIcon = () => <svg className="test-icon" />

describe('TabNavigation.Link', () => {
  it('renders', () => {
    render(<TabNavigationLink href="/" />)

    const component = screen.getByRole('listitem')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<TabNavigationLink href="/" />)

    const item = screen.getByRole('listitem')

    expect(item).toHaveClass('ams-tab-navigation__item')

    const link = screen.getByRole('link')

    expect(link).toHaveClass('ams-tab-navigation__link')
  })

  it('renders an extra class name', () => {
    render(<TabNavigationLink className="extra" href="/" />)

    const component = screen.getByRole('link')

    expect(component).toHaveClass('ams-tab-navigation__link extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLAnchorElement>()

    render(<TabNavigationLink href="/" ref={ref} />)

    const component = screen.getByRole('link')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<TabNavigationLink aria-hidden={false} data-test="data-test" href="/" id="id" />)

    const component = screen.getByRole('link')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders the badge', () => {
    render(
      <TabNavigationLink badge={{ color: 'red', label: 3 }} href="/">
        Label
      </TabNavigationLink>,
    )

    const component = screen.getByRole('link', { name: 'Label 3' })
    const badge = screen.getByText('3')

    expect(badge).toHaveClass('ams-badge ams-badge--red')
    expect(component).toContainElement(badge)
    expect(component).not.toHaveAttribute('badge')
  })

  it('renders a badge with a string label without color', () => {
    render(
      <TabNavigationLink badge={{ label: 'Nieuw' }} href="/">
        Label
      </TabNavigationLink>,
    )

    const component = screen.getByRole('link', { name: 'Label Nieuw' })
    const badge = screen.getByText('Nieuw')

    expect(badge).toHaveAttribute('class', 'ams-badge')
    expect(component).toContainElement(badge)
  })

  it('renders the badge when its label is zero', () => {
    render(
      <TabNavigationLink badge={{ label: 0 }} href="/">
        Label
      </TabNavigationLink>,
    )

    const component = screen.getByRole('link', { name: 'Label 0' })

    expect(component).toContainElement(screen.getByText('0'))
  })

  it('passes aria-current', () => {
    render(<TabNavigationLink aria-current="page" href="/" />)

    const component = screen.getByRole('link')

    expect(component).toHaveAttribute('aria-current', 'page')
  })

  it('renders a custom link component', () => {
    const CustomLink = ({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => (
      <a {...props} data-custom="true">
        {children}
      </a>
    )

    render(<TabNavigationLink href="/test" linkComponent={CustomLink} />)

    const component = screen.getByRole('link')

    expect(component).toHaveAttribute('data-custom', 'true')
    expect(component).toHaveAttribute('href', '/test')
  })

  it('forwards the ref to an intrinsic link component', () => {
    const ref = createRef<HTMLAnchorElement>()

    render(<TabNavigationLink href="/test" linkComponent="a" ref={ref} />)

    expect(ref.current).toBe(screen.getByRole('link'))
  })

  it('does not forward the ref to a custom link component', () => {
    const ref = createRef<HTMLAnchorElement>()
    const CustomLink = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement>>(
      function CustomLink(props, customRef) {
        return <a {...props} ref={customRef} />
      },
    )

    render(<TabNavigationLink href="/test" linkComponent={CustomLink} ref={ref} />)

    expect(ref.current).toBeNull()
  })

  it('renders no icon by default', () => {
    const { container } = render(<TabNavigationLink href="/" />)

    const icon = container.querySelector('.ams-icon')

    expect(icon).not.toBeInTheDocument()
  })

  it('renders an icon', () => {
    render(<TabNavigationLink href="/" icon={TestIcon} />)

    const component = screen.getByRole('link')
    const icon = component.querySelector('.test-icon')

    expect(icon).toBeInTheDocument()
  })

  it('renders nothing without badge', () => {
    render(<TabNavigationLink href="/">Label</TabNavigationLink>)

    const component = screen.getByRole('link', { name: 'Label' })

    expect(component.querySelector('.ams-badge')).not.toBeInTheDocument()
  })

  it('renders the href', () => {
    render(<TabNavigationLink href="/test" />)

    const component = screen.getByRole('link')

    expect(component).toHaveAttribute('href', '/test')
  })
})
