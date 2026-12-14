/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { StarIcon } from '@amsterdam/design-system-react-icons'
import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { ErrorMessage } from './ErrorMessage'

describe('ErrorMessage', () => {
  it('renders', () => {
    render(<ErrorMessage />)

    const component = screen.getByRole('paragraph')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<ErrorMessage />)

    const component = screen.getByRole('paragraph')

    expect(component).toHaveClass('ams-error-message')
  })

  it('renders an extra class name', () => {
    render(<ErrorMessage className="extra" />)

    const component = screen.getByRole('paragraph')

    expect(component).toHaveClass('ams-error-message extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLParagraphElement>()

    render(<ErrorMessage ref={ref} />)

    const component = screen.getByRole('paragraph')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<ErrorMessage aria-hidden={false} data-test="data-test" id="id" />)

    const component = screen.getByRole('paragraph')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders a custom prefix', () => {
    render(<ErrorMessage prefix="Error" />)

    const component = screen.getByText('Error', { exact: false })

    expect(component).toBeInTheDocument()
  })

  it('renders a Dutch prefix by default', () => {
    render(<ErrorMessage />)

    const component = screen.getByText('Invoerfout', { exact: false })

    expect(component).toBeInTheDocument()
  })

  it('renders the prefix as visually hidden text', () => {
    render(<ErrorMessage />)

    const component = screen.getByText('Invoerfout:')

    expect(component).toHaveClass('ams-visually-hidden')
  })

  it('renders an icon', () => {
    const { container } = render(<ErrorMessage />)

    const iconWrapper = container.querySelector('.ams-icon')
    const icon = container.querySelector('svg')

    expect(iconWrapper).toBeInTheDocument()
    expect(icon).toBeInTheDocument()
  })

  it('renders a custom icon', () => {
    render(<ErrorMessage icon={<StarIcon className="test-class" />} />)

    const component = screen.getByRole('paragraph')
    const icon = component.querySelector('svg')

    expect(icon).toHaveClass('test-class')
  })

  it('does not render the prefix when prefix is empty', () => {
    const { container } = render(<ErrorMessage prefix="" />)

    expect(container.querySelector('.ams-visually-hidden')).not.toBeInTheDocument()
  })
})
