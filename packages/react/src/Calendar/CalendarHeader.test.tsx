/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen, within } from '@testing-library/react'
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

  it('calls the matching callback for each navigation button', () => {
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

    screen.getByRole('button', { name: 'Vorig jaar' }).click()
    screen.getByRole('button', { name: 'Vorige maand' }).click()
    screen.getByRole('button', { name: 'Volgende maand' }).click()
    screen.getByRole('button', { name: 'Volgend jaar' }).click()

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
        nextMonthButtonIcon={<svg data-testid="next-month" />}
        nextYearButtonIcon={<svg data-testid="next-year" />}
        previousMonthButtonIcon={<svg data-testid="previous-month" />}
        previousYearButtonIcon={<svg data-testid="previous-year" />}
      />,
    )

    expect(within(screen.getByRole('button', { name: 'Vorig jaar' })).getByTestId('previous-year')).toBeInTheDocument()
    expect(
      within(screen.getByRole('button', { name: 'Vorige maand' })).getByTestId('previous-month'),
    ).toBeInTheDocument()
    expect(within(screen.getByRole('button', { name: 'Volgende maand' })).getByTestId('next-month')).toBeInTheDocument()
    expect(within(screen.getByRole('button', { name: 'Volgend jaar' })).getByTestId('next-year')).toBeInTheDocument()
  })
})
