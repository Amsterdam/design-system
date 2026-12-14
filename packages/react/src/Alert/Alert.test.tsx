/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { Alert } from './Alert'

const severities = ['error', 'success', 'warning'] as const

describe('Alert', () => {
  it('renders', () => {
    render(<Alert heading="Let op!" headingLevel={2} />)

    const component = screen.getByRole('region', { name: 'Let op!' })

    const icon = component?.querySelector('.ams-alert__severity-indicator > .ams-icon')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
    expect(icon).toBeInTheDocument()
    expect(icon).not.toBeVisible() // The icon is hidden by default, and only shown when the CSS loads.
  })

  it('renders the design system class name', () => {
    render(<Alert heading="Let op!" headingLevel={2} />)

    const component = screen.getByRole('region', { name: 'Let op!' })

    expect(component).toHaveClass('ams-alert')
  })

  it('renders an extra class name', () => {
    render(<Alert className="extra" heading="Let op!" headingLevel={2} />)

    const component = screen.getByRole('region', { name: 'Let op!' })

    expect(component).toHaveClass('ams-alert extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()

    render(<Alert heading="Let op!" headingLevel={2} ref={ref} />)

    const component = screen.getByRole('region', { name: 'Let op!' })

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<Alert aria-hidden={false} data-test="data-test" heading="Let op!" headingLevel={2} id="id" />)

    const component = screen.getByRole('region', { name: 'Let op!' })

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders the heading at the level of headingLevel', () => {
    render(<Alert heading="Let op!" headingLevel={4} />)

    const heading = screen.getByRole('heading', { level: 4, name: 'Let op!' })

    expect(heading).toBeInTheDocument()
  })

  it('renders no severity class name by default', () => {
    render(<Alert heading="Let op!" headingLevel={2} />)

    const component = screen.getByRole('region', { name: 'Let op!' })

    expect(component).toHaveAttribute('class', 'ams-alert')
  })

  severities.forEach((severity) => {
    it(`renders the class name for severity ‘${severity}’`, () => {
      render(<Alert heading="Let op!" headingLevel={2} severity={severity} />)

      const component = screen.getByRole('region', { name: 'Let op!' })

      expect(component).toHaveClass(`ams-alert--${severity}`)
    })
  })

  it('renders the heading', () => {
    render(<Alert heading="Test heading" headingLevel={2} />)

    const heading = screen.getByRole('heading', {
      name: 'Test heading',
    })

    expect(heading).toBeInTheDocument()
  })

  it('renders a close button when closeable', () => {
    render(<Alert closeable heading="Let op!" headingLevel={2} />)

    const component = screen.getByRole('region', { name: 'Let op!' })
    const closeButton = component?.querySelector('.ams-icon-button')

    expect(closeButton).toBeInTheDocument()
    expect(closeButton).toBeVisible()
  })

  it('renders a custom closeButtonLabel', () => {
    render(<Alert closeable closeButtonLabel="Close" heading="Let op!" headingLevel={2} />)

    const closeButton = screen.getByRole('button', { name: 'Close' })

    expect(closeButton).toBeInTheDocument()
  })

  it('renders a default closeButtonLabel', () => {
    render(<Alert closeable heading="Let op!" headingLevel={2} />)

    const closeButton = screen.getByRole('button', { name: 'Sluiten' })

    expect(closeButton).toBeInTheDocument()
  })

  it('labels each alert with a unique generated id by default', () => {
    render(
      <>
        <Alert heading="First" headingLevel={2} />
        <Alert heading="Second" headingLevel={2} />
      </>,
    )

    const [first, second] = screen.getAllByRole('region')

    const firstId = first.getAttribute('aria-labelledby')
    const secondId = second.getAttribute('aria-labelledby')

    expect(firstId).toBeTruthy()
    expect(secondId).toBeTruthy()
    expect(firstId).not.toEqual(secondId)
  })

  it('labels the alert with a custom headingId', () => {
    render(<Alert heading="Let op!" headingId="custom-heading-id" headingLevel={2} />)

    const component = screen.getByRole('region', { name: 'Let op!' })

    expect(component).toBeInTheDocument()
    expect(component).toHaveAttribute('aria-labelledby', 'custom-heading-id')
  })

  it('does not label the alert when headingId is null', () => {
    const { container } = render(<Alert heading="Let op!" headingId={null} headingLevel={2} />)

    const component = container.querySelector(':only-child')

    expect(component).not.toHaveAttribute('aria-labelledby')
  })

  it('labels the alert with a generated id when headingId is empty', () => {
    render(<Alert heading="Let op!" headingId="" headingLevel={2} />)

    const component = screen.getByRole('region', { name: 'Let op!' })

    expect(component.getAttribute('aria-labelledby')).toBeTruthy()
  })

  it('calls onClose when the close button is clicked', async () => {
    const user = userEvent.setup()

    const onClose = vi.fn()
    render(<Alert closeable heading="Let op!" headingLevel={2} onClose={onClose} />)

    const component = screen.getByRole('region', { name: 'Let op!' })
    const closeButton = component?.querySelector('.ams-icon-button')

    await user.click(closeButton!)

    expect(onClose).toHaveBeenCalled()
  })
})
