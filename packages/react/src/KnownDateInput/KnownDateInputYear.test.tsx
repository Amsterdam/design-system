/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { KnownDateInput } from './KnownDateInput'
import { KnownDateInputYear } from './KnownDateInputYear'

describe('KnownDateInput.Year', () => {
  it('renders', () => {
    render(<KnownDateInputYear />)

    const component = screen.getByLabelText('Jaar')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLInputElement>()

    render(<KnownDateInputYear ref={ref} />)

    expect(ref.current).toBe(screen.getByRole('textbox'))
  })

  it('renders the design system class names', () => {
    render(<KnownDateInputYear />)

    expect(screen.getByRole('textbox')).toHaveClass('ams-known-date-input__input ams-known-date-input__input--year')
  })

  it('renders an extra class name on the input', () => {
    render(<KnownDateInputYear className="extra" />)

    expect(screen.getByRole('textbox')).toHaveClass('ams-known-date-input__input extra')
  })

  it('renders a default label', () => {
    render(<KnownDateInputYear />)

    expect(screen.getByLabelText('Jaar')).toBeInTheDocument()
  })

  it('renders a custom label', () => {
    render(<KnownDateInputYear label="Year" />)

    expect(screen.getByLabelText('Year')).toBeInTheDocument()
  })

  it('generates an id ending in ‘year’', () => {
    render(<KnownDateInputYear />)

    expect(screen.getByRole('textbox').id).toMatch(/-year$/)
  })

  it('sets size ‘4’', () => {
    render(<KnownDateInputYear />)

    expect(screen.getByRole('textbox')).toHaveAttribute('size', '4')
  })

  it('passes additional props to the input', () => {
    render(<KnownDateInputYear invalid name="jaar" />)

    expect(screen.getByRole('textbox')).toHaveAttribute('name', 'jaar')
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('sets autocomplete ‘bday-year’ for autoComplete ‘birth-date’', () => {
    render(
      <KnownDateInput autoComplete="birth-date">
        <KnownDateInputYear />
      </KnownDateInput>,
    )

    expect(screen.getByRole('textbox')).toHaveAttribute('autocomplete', 'bday-year')
  })

  it('sets autocomplete ‘cc-exp-year’ for autoComplete ‘credit-card-expiry-date’', () => {
    render(
      <KnownDateInput autoComplete="credit-card-expiry-date">
        <KnownDateInputYear />
      </KnownDateInput>,
    )

    expect(screen.getByRole('textbox')).toHaveAttribute('autocomplete', 'cc-exp-year')
  })
})
