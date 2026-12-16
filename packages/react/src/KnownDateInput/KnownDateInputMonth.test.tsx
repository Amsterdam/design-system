/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { KnownDateInput } from './KnownDateInput'
import { KnownDateInputMonth } from './KnownDateInputMonth'

describe('KnownDateInput.Month', () => {
  it('renders', () => {
    render(<KnownDateInputMonth />)

    const component = screen.getByLabelText('Maand')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class names', () => {
    render(<KnownDateInputMonth />)

    expect(screen.getByRole('textbox')).not.toHaveClass('ams-known-date-input__input--year')
  })

  it('renders an extra class name on the input', () => {
    render(<KnownDateInputMonth className="extra" />)

    expect(screen.getByRole('textbox')).toHaveClass('ams-known-date-input__input extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLInputElement>()

    render(<KnownDateInputMonth ref={ref} />)

    expect(ref.current).toBe(screen.getByRole('textbox'))
  })

  it('passes additional props to the input', () => {
    render(<KnownDateInputMonth invalid name="maand" />)

    expect(screen.getByRole('textbox')).toHaveAttribute('name', 'maand')
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('renders a custom label', () => {
    render(<KnownDateInputMonth label="Month" />)

    expect(screen.getByLabelText('Month')).toBeInTheDocument()
  })

  it('renders a default label', () => {
    render(<KnownDateInputMonth />)

    expect(screen.getByLabelText('Maand')).toBeInTheDocument()
  })

  it('generates an id ending in ‘month’', () => {
    render(<KnownDateInputMonth />)

    expect(screen.getByRole('textbox').id).toMatch(/-month$/)
  })

  it('sets size ‘2’', () => {
    render(<KnownDateInputMonth />)

    expect(screen.getByRole('textbox')).toHaveAttribute('size', '2')
  })

  it('sets autocomplete ‘bday-month’ for autoComplete ‘birth-date’', () => {
    render(
      <KnownDateInput autoComplete="birth-date">
        <KnownDateInputMonth />
      </KnownDateInput>,
    )

    expect(screen.getByRole('textbox')).toHaveAttribute('autocomplete', 'bday-month')
  })

  it('sets autocomplete ‘cc-exp-month’ for autoComplete ‘credit-card-expiry-date’', () => {
    render(
      <KnownDateInput autoComplete="credit-card-expiry-date">
        <KnownDateInputMonth />
      </KnownDateInput>,
    )

    expect(screen.getByRole('textbox')).toHaveAttribute('autocomplete', 'cc-exp-month')
  })
})
