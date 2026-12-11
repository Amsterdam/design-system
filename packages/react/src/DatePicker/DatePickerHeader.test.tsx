/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { DatePickerHeader } from './DatePickerHeader'

const defaultProps = {
  captionId: 'caption',
  goToNextMonth: () => {},
  goToNextYear: () => {},
  goToPreviousMonth: () => {},
  goToPreviousYear: () => {},
  locale: 'nl-NL',
  month: new Date(2026, 2, 1),
}

describe('DatePickerHeader', () => {
  it('renders the design system class name', () => {
    const { container } = render(<DatePickerHeader {...defaultProps} />)

    expect(container.querySelector(':only-child')).toHaveClass('ams-date-picker__header')
  })

  it('renders the design system class name on the caption', () => {
    render(<DatePickerHeader {...defaultProps} />)

    expect(screen.getByText('maart 2026')).toHaveClass('ams-date-picker__caption')
  })

  it('renders a custom nextYearButtonLabel', () => {
    render(<DatePickerHeader {...defaultProps} nextYearButtonLabel="Next year" />)

    expect(screen.getByRole('button', { name: 'Next year' })).toBeInTheDocument()
  })

  it('renders a custom previousMonthButtonLabel', () => {
    render(<DatePickerHeader {...defaultProps} previousMonthButtonLabel="Previous month" />)

    expect(screen.getByRole('button', { name: 'Previous month' })).toBeInTheDocument()
  })

  it('renders a custom previousYearButtonLabel', () => {
    render(<DatePickerHeader {...defaultProps} previousYearButtonLabel="Previous year" />)

    expect(screen.getByRole('button', { name: 'Previous year' })).toBeInTheDocument()
  })

  it('renders the month and year caption with captionId', () => {
    render(<DatePickerHeader {...defaultProps} />)

    expect(screen.getByText('maart 2026')).toHaveAttribute('id', 'caption')
  })

  it('renders the four navigation buttons with default labels', () => {
    render(<DatePickerHeader {...defaultProps} />)

    expect(screen.getByRole('button', { name: 'Vorig jaar' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Vorige maand' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Volgende maand' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Volgend jaar' })).toBeInTheDocument()
  })

  it('calls the matching callback for each navigation button', async () => {
    const user = userEvent.setup()

    const goToNextMonth = vi.fn()
    const goToPreviousYear = vi.fn()

    render(<DatePickerHeader {...defaultProps} goToNextMonth={goToNextMonth} goToPreviousYear={goToPreviousYear} />)

    await user.click(screen.getByRole('button', { name: 'Volgende maand' }))
    await user.click(screen.getByRole('button', { name: 'Vorig jaar' }))

    expect(goToNextMonth).toHaveBeenCalledTimes(1)
    expect(goToPreviousYear).toHaveBeenCalledTimes(1)
  })

  it('calls goToNextYear when the next year button is clicked', async () => {
    const user = userEvent.setup()

    const goToNextYear = vi.fn()

    render(<DatePickerHeader {...defaultProps} goToNextYear={goToNextYear} />)

    await user.click(screen.getByRole('button', { name: 'Volgend jaar' }))

    expect(goToNextYear).toHaveBeenCalledTimes(1)
  })

  it('calls goToPreviousMonth when the previous month button is clicked', async () => {
    const user = userEvent.setup()

    const goToPreviousMonth = vi.fn()

    render(<DatePickerHeader {...defaultProps} goToPreviousMonth={goToPreviousMonth} />)

    await user.click(screen.getByRole('button', { name: 'Vorige maand' }))

    expect(goToPreviousMonth).toHaveBeenCalledTimes(1)
  })

  it('renders a custom navigation button label', () => {
    render(<DatePickerHeader {...defaultProps} nextMonthButtonLabel="Volgende" />)

    expect(screen.getByRole('button', { name: 'Volgende' })).toBeInTheDocument()
  })

  it('enables the navigation buttons by default', () => {
    render(<DatePickerHeader {...defaultProps} />)

    screen.getAllByRole('button').forEach((button) => {
      expect(button).toBeEnabled()
    })
  })

  it('disables the previous month button when disablePreviousMonth', () => {
    render(<DatePickerHeader {...defaultProps} disablePreviousMonth />)

    expect(screen.getByRole('button', { name: 'Vorige maand' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Vorig jaar' })).not.toBeDisabled()
  })

  it('disables the next year button when disableNextYear', () => {
    render(<DatePickerHeader {...defaultProps} disableNextYear />)

    expect(screen.getByRole('button', { name: 'Volgend jaar' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Volgende maand' })).not.toBeDisabled()
  })

  it('disables the navigation buttons that are out of bounds', () => {
    render(<DatePickerHeader {...defaultProps} disableNextMonth disablePreviousYear />)

    expect(screen.getByRole('button', { name: 'Volgende maand' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Vorig jaar' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Vorige maand' })).not.toBeDisabled()
  })

  it('renders directional default icons', () => {
    const { container } = render(<DatePickerHeader {...defaultProps} />)

    // The default chevrons carry `data-directional`, so the Icon styles flip them under `dir="rtl"`.
    expect(container.querySelectorAll('svg[data-directional="true"]')).toHaveLength(4)
  })

  it('renders custom navigation button icons', () => {
    render(
      <DatePickerHeader
        {...defaultProps}
        nextMonthButtonIcon={<svg className="next-month" />}
        nextYearButtonIcon={<svg className="next-year" />}
        previousMonthButtonIcon={<svg className="previous-month" />}
        previousYearButtonIcon={<svg className="previous-year" />}
      />,
    )

    const buttonIcon = (name: string, className: string) =>
      screen.getByRole('button', { name }).querySelector(`.${className}`)

    expect(buttonIcon('Vorig jaar', 'previous-year')).toBeInTheDocument()
    expect(buttonIcon('Vorige maand', 'previous-month')).toBeInTheDocument()
    expect(buttonIcon('Volgende maand', 'next-month')).toBeInTheDocument()
    expect(buttonIcon('Volgend jaar', 'next-year')).toBeInTheDocument()
  })
})
