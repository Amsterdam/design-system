/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { KnownDateInput } from './KnownDateInput'

describe('KnownDateInput', () => {
  it('renders', () => {
    const { container } = render(<KnownDateInput />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<KnownDateInput />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-known-date-input')
  })

  it('renders an extra class name', () => {
    const { container } = render(<KnownDateInput className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-known-date-input extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()

    const { container } = render(<KnownDateInput ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<KnownDateInput aria-hidden="false" data-test="data-test" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders its fields', () => {
    render(
      <KnownDateInput>
        <KnownDateInput.Day />
        <KnownDateInput.Month />
        <KnownDateInput.Year />
      </KnownDateInput>,
    )

    expect(screen.getByLabelText('Dag')).toBeInTheDocument()
    expect(screen.getByLabelText('Maand')).toBeInTheDocument()
    expect(screen.getByLabelText('Jaar')).toBeInTheDocument()
  })

  it('passes autoComplete to its subcomponents', () => {
    render(
      <KnownDateInput autoComplete="birth-date">
        <KnownDateInput.Day />
        <KnownDateInput.Month />
        <KnownDateInput.Year />
      </KnownDateInput>,
    )

    expect(screen.getByLabelText('Dag')).toHaveAttribute('autocomplete', 'bday-day')
    expect(screen.getByLabelText('Maand')).toHaveAttribute('autocomplete', 'bday-month')
    expect(screen.getByLabelText('Jaar')).toHaveAttribute('autocomplete', 'bday-year')
  })

  it('does not set autocomplete on its container', () => {
    const { container } = render(<KnownDateInput autoComplete="birth-date" />)

    const component = container.querySelector(':only-child')

    expect(component).not.toHaveAttribute('autocomplete')
  })
})
