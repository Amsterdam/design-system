/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { AnchorHTMLAttributes } from 'react'

import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { CalendarBody } from './CalendarBody'

const may2026 = new Date(2026, 4, 1)
const june2026 = new Date(2026, 5, 1)

describe('CalendarBody', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders the design system class name', () => {
    const { container } = render(<CalendarBody linkTemplate={() => undefined} locale="nl-NL" month={june2026} />)

    expect(container.querySelector(':only-child')).toHaveClass('ams-calendar__body')
  })

  it('renders the design system class name on the weekday names', () => {
    render(<CalendarBody linkTemplate={() => undefined} locale="nl-NL" month={june2026} />)

    expect(screen.getByText('ma')).toHaveClass('ams-calendar__weekday')
  })

  it('leaves the days before the first of the month empty', () => {
    const { container } = render(<CalendarBody linkTemplate={() => undefined} locale="nl-NL" month={may2026} />)

    expect(container.querySelectorAll('.ams-calendar__body > span:not([class])')).toHaveLength(4)
  })

  it('uses narrow weekday names for Arabic', () => {
    const { container } = render(
      <CalendarBody linkTemplate={(date) => `/day/${date.getDate()}`} locale="ar-MA" month={june2026} />,
    )

    const monday = new Date(2026, 5, 1)
    const narrow = new Intl.DateTimeFormat('ar-MA', { weekday: 'narrow' }).format(monday)

    expect(narrow).not.toBe(new Intl.DateTimeFormat('ar-MA', { weekday: 'short' }).format(monday))
    expect(container.querySelector('.ams-calendar__weekday')).toHaveTextContent(narrow)
  })

  it('sets aria-hidden on the weekday names', () => {
    render(<CalendarBody linkTemplate={() => undefined} locale="nl-NL" month={june2026} />)

    expect(screen.getByText('ma')).toHaveAttribute('aria-hidden', 'true')
  })

  it('renders a custom link component', () => {
    const CustomLink = (linkProps: AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...linkProps} data-custom />

    render(
      <CalendarBody
        linkComponent={CustomLink}
        linkTemplate={(date) => `/day/${date.getDate()}`}
        locale="nl-NL"
        month={june2026}
      />,
    )

    screen.getAllByRole('link').forEach((link) => {
      expect(link).toHaveAttribute('data-custom')
    })
  })

  it('renders a link for each day in the month', () => {
    render(<CalendarBody linkTemplate={(date) => `/day/${date.getDate()}`} locale="nl-NL" month={june2026} />)

    expect(screen.getAllByRole('link')).toHaveLength(30)
  })

  it('does not render days from the previous or next month', () => {
    // May 2026 starts on a Friday, so without this rule the trailing days of April would appear.
    render(<CalendarBody linkTemplate={(date) => `/day/${date.getDate()}`} locale="nl-NL" month={may2026} />)

    expect(screen.getAllByRole('link')).toHaveLength(31)
  })

  it('marks today as the current date', () => {
    const today = new Date(2026, 5, 15)
    vi.useFakeTimers()
    vi.setSystemTime(today)

    render(<CalendarBody linkTemplate={(date) => `/day/${date.getDate()}`} locale="nl-NL" month={today} />)

    const currentDate = screen.getByRole('link', { current: 'date' })

    expect(currentDate).toHaveTextContent(String(today.getDate()))
    expect(currentDate).toHaveClass('ams-calendar__day-link--current')
  })

  it('does not mark any date as current in another month', () => {
    render(
      <CalendarBody linkTemplate={(date) => `/day/${date.getDate()}`} locale="nl-NL" month={new Date(2020, 0, 1)} />,
    )

    expect(screen.queryByRole('link', { current: 'date' })).not.toBeInTheDocument()
  })

  it('renders seven weekday names starting on Monday', () => {
    const { container } = render(<CalendarBody linkTemplate={() => undefined} locale="nl-NL" month={june2026} />)

    const weekdays = Array.from(container.querySelectorAll('.ams-calendar__weekday'))

    expect(weekdays.map((weekday) => weekday.textContent)).toEqual(['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'])
  })
})
