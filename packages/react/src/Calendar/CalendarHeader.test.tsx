/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { CalendarHeader } from './CalendarHeader'

const june2026 = new Date(2026, 5, 1)

const noop = () => {}

describe('CalendarHeader', () => {
  it('renders the design system class name', () => {
    const { container } = render(
      <CalendarHeader
        goToNextMonth={noop}
        goToNextYear={noop}
        goToPreviousMonth={noop}
        goToPreviousYear={noop}
        locale="nl-NL"
        month={june2026}
      />,
    )

    expect(container.querySelector(':only-child')).toHaveClass('ams-calendar__header')
  })

  it('renders the design system class name on the caption', () => {
    render(
      <CalendarHeader
        goToNextMonth={noop}
        goToNextYear={noop}
        goToPreviousMonth={noop}
        goToPreviousYear={noop}
        locale="nl-NL"
        month={june2026}
      />,
    )

    expect(screen.getByText('juni 2026')).toHaveClass('ams-calendar__caption')
  })

  it('renders directional default icons', () => {
    const { container } = render(
      <CalendarHeader
        goToNextMonth={noop}
        goToNextYear={noop}
        goToPreviousMonth={noop}
        goToPreviousYear={noop}
        locale="nl-NL"
        month={june2026}
      />,
    )

    // The default chevrons carry `data-directional`, so the Icon styles flip them under `dir="rtl"`.
    expect(container.querySelectorAll('svg[data-directional="true"]')).toHaveLength(4)
  })

  it('renders custom navigation button icons', () => {
    render(
      <CalendarHeader
        goToNextMonth={noop}
        goToNextYear={noop}
        goToPreviousMonth={noop}
        goToPreviousYear={noop}
        locale="nl-NL"
        month={june2026}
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

  it('renders the month and year in the locale', () => {
    render(
      <CalendarHeader
        goToNextMonth={noop}
        goToNextYear={noop}
        goToPreviousMonth={noop}
        goToPreviousYear={noop}
        locale="nl-NL"
        month={june2026}
      />,
    )

    expect(screen.getByText('juni 2026')).toBeInTheDocument()
  })

  it('calls the matching callback for each navigation button', async () => {
    const user = userEvent.setup()

    const goToNextMonth = vi.fn()
    const goToNextYear = vi.fn()
    const goToPreviousMonth = vi.fn()
    const goToPreviousYear = vi.fn()

    render(
      <CalendarHeader
        goToNextMonth={goToNextMonth}
        goToNextYear={goToNextYear}
        goToPreviousMonth={goToPreviousMonth}
        goToPreviousYear={goToPreviousYear}
        locale="nl-NL"
        month={june2026}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Vorig jaar' }))
    await user.click(screen.getByRole('button', { name: 'Vorige maand' }))
    await user.click(screen.getByRole('button', { name: 'Volgende maand' }))
    await user.click(screen.getByRole('button', { name: 'Volgend jaar' }))

    expect(goToPreviousYear).toHaveBeenCalledOnce()
    expect(goToPreviousMonth).toHaveBeenCalledOnce()
    expect(goToNextMonth).toHaveBeenCalledOnce()
    expect(goToNextYear).toHaveBeenCalledOnce()
  })

  it('renders default navigation button labels', () => {
    render(
      <CalendarHeader
        goToNextMonth={noop}
        goToNextYear={noop}
        goToPreviousMonth={noop}
        goToPreviousYear={noop}
        locale="nl-NL"
        month={june2026}
      />,
    )

    expect(screen.getAllByRole('button').map((button) => button.textContent)).toEqual([
      'Vorig jaar',
      'Vorige maand',
      'Volgende maand',
      'Volgend jaar',
    ])
  })

  it('renders custom navigation button labels', () => {
    render(
      <CalendarHeader
        goToNextMonth={noop}
        goToNextYear={noop}
        goToPreviousMonth={noop}
        goToPreviousYear={noop}
        locale="nl-NL"
        month={june2026}
        nextMonthButtonLabel="Next month"
        nextYearButtonLabel="Next year"
        previousMonthButtonLabel="Previous month"
        previousYearButtonLabel="Previous year"
      />,
    )

    expect(screen.getByRole('button', { name: 'Previous year' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Previous month' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Next month' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Next year' })).toBeInTheDocument()
  })
})
