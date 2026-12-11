/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { AnchorHTMLAttributes } from 'react'

import { ChevronForwardIcon, StarIcon } from '@amsterdam/design-system-react-icons'
import { render, screen } from '@testing-library/react'
import { createRef, forwardRef } from 'react'
import { describe, expect, it } from 'vitest'

import { LinkList } from './LinkList'

describe('LinkList.Link', () => {
  it('renders', () => {
    const { container } = render(<LinkList.Link href="#" />)

    const listItem = screen.getByRole('listitem')
    const link = screen.getByRole('link')
    const icon = container.querySelector('svg')

    expect(listItem).toBeInTheDocument()
    expect(listItem).toBeVisible()
    expect(link).toBeInTheDocument()
    expect(link).toBeVisible()
    expect(icon).toBeInTheDocument()
    expect(icon).not.toBeVisible() // The icon is hidden by default, and only shown when the CSS loads.
  })

  it('renders the design system class name', () => {
    render(<LinkList.Link href="#" />)

    const listItem = screen.getByRole('listitem')
    const component = screen.getByRole('link')

    expect(listItem).toHaveClass('ams-link-list__item')
    expect(component).toHaveClass('ams-link-list__link')
  })

  it('renders an extra class name', () => {
    render(<LinkList.Link className="extra" href="#" />)

    const component = screen.getByRole('link')

    expect(component).toHaveClass('ams-link-list__link extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLAnchorElement>()

    render(<LinkList.Link href="#" ref={ref} />)

    const component = screen.getByRole('link')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<LinkList.Link aria-hidden="false" data-test="data-test" href="#" id="id" />)

    const component = screen.getByRole('link')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders the class name for color ‘contrast’', () => {
    render(<LinkList.Link color="contrast" href="#" />)

    const component = screen.getByRole('link')

    expect(component).toHaveClass('ams-link-list__link--contrast')
  })

  it('renders the class name for color ‘inverse’', () => {
    render(<LinkList.Link color="inverse" href="#" />)

    const component = screen.getByRole('link')

    expect(component).toHaveClass('ams-link-list__link--inverse')
  })

  it('renders the class name for size ‘small’', () => {
    render(<LinkList.Link href="#" size="small" />)

    const component = screen.getByRole('link')

    expect(component).toHaveClass('ams-link-list__link--small')
  })

  it('renders the class name for size ‘large’', () => {
    render(<LinkList.Link href="#" size="large" />)

    const component = screen.getByRole('link')

    expect(component).toHaveClass('ams-link-list__link--large')
  })

  it('renders a default icon', () => {
    const { container } = render(<LinkList.Link href="#" />)
    const { container: chevronContainer } = render(<ChevronForwardIcon />)

    const icon = container.querySelector('svg')
    const chevron = chevronContainer.querySelector('svg')

    expect(icon).toBeInTheDocument()
    expect(icon?.outerHTML).toBe(chevron?.outerHTML)
  })

  it('renders a custom link component', () => {
    const CustomLink = ({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => (
      <a {...props} data-custom="true">
        {children}
      </a>
    )

    render(<LinkList.Link href="/test" linkComponent={CustomLink} />)

    const component = screen.getByRole('link')

    expect(component).toHaveAttribute('data-custom', 'true')
    expect(component).toHaveAttribute('href', '/test')
    expect(component).toHaveClass('ams-link-list__link')
  })

  it('forwards the ref to an intrinsic link component', () => {
    const ref = createRef<HTMLAnchorElement>()

    render(<LinkList.Link href="/test" linkComponent="a" ref={ref} />)

    expect(ref.current).toBe(screen.getByRole('link'))
  })

  it('does not forward the ref to a custom link component', () => {
    const ref = createRef<HTMLAnchorElement>()
    const CustomLink = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement>>(
      function CustomLink(props, customRef) {
        return <a {...props} ref={customRef} />
      },
    )

    render(<LinkList.Link href="/test" linkComponent={CustomLink} ref={ref} />)

    expect(ref.current).toBeNull()
  })

  it('renders a custom icon', () => {
    render(<LinkList.Link href="#" icon={<StarIcon className="test-class" />} />)

    const component = screen.getByRole('link')
    const icon = component.querySelector('.test-class')

    expect(icon).toBeInTheDocument()
  })

  it('passes size to the icon', () => {
    render(<LinkList.Link href="#" size="large" />)

    const component = screen.getByRole('link')
    const icon = component.querySelector('.ams-icon')

    expect(icon).toHaveClass('ams-icon--large')
  })

  it('renders the href', () => {
    render(<LinkList.Link href="/test" />)

    const component = screen.getByRole('link')

    expect(component).toHaveAttribute('href', '/test')
  })
})
