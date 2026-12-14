/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { AnchorHTMLAttributes } from 'react'

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Calendar } from './Calendar'

const june2026 = new Date(2026, 5, 1)

describe('Calendar', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders', () => {
    render(<Calendar linkTemplate={() => undefined} />)

    const component = screen.getByRole('navigation')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<Calendar linkTemplate={() => undefined} />)

    expect(screen.getByRole('navigation')).toHaveClass('ams-calendar')
  })

  it('renders an extra class name', () => {
    render(<Calendar className="extra" linkTemplate={() => undefined} />)

    expect(screen.getByRole('navigation')).toHaveClass('ams-calendar extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLElement>()

    const { container } = render(<Calendar linkTemplate={() => undefined} ref={ref} />)

    expect(ref.current).toBe(container.querySelector(':only-child'))
  })

  it('passes additional props', () => {
    render(<Calendar data-test="data-test" id="id" linkTemplate={() => undefined} />)

    const component = screen.getByRole('navigation')

    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('shows defaultMonth', () => {
    render(<Calendar defaultMonth={june2026} linkTemplate={() => undefined} />)

    expect(screen.getByText('juni 2026')).toBeInTheDocument()
  })

  it('shows the current month by default', () => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date(2026, 2, 4))

    render(<Calendar linkTemplate={() => undefined} />)

    expect(screen.getByText('maart 2026')).toBeInTheDocument()
  })

  it('navigates to the next month', async () => {
    const user = userEvent.setup()

    render(<Calendar defaultMonth={june2026} linkTemplate={() => undefined} />)

    await user.click(screen.getByRole('button', { name: 'Volgende maand' }))

    expect(screen.getByText('juli 2026')).toBeInTheDocument()
  })

  it('navigates to the previous year', async () => {
    const user = userEvent.setup()

    render(<Calendar defaultMonth={june2026} linkTemplate={() => undefined} />)

    await user.click(screen.getByRole('button', { name: 'Vorig jaar' }))

    expect(screen.getByText('juni 2025')).toBeInTheDocument()
  })

  it('renders each date as a link built by linkTemplate', () => {
    render(<Calendar defaultMonth={june2026} linkTemplate={(date) => `/day/${date.getDate()}`} />)

    expect(screen.getByRole('link', { name: 'maandag 15 juni 2026' })).toHaveAttribute('href', '/day/15')
  })

  it('renders no links without linkTemplate', () => {
    render(<Calendar defaultMonth={june2026} />)

    expect(screen.getByRole('navigation')).toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('renders custom navigation button labels', () => {
    render(
      <Calendar
        linkTemplate={() => undefined}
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

  it('labels the navigation with a default accessibleName', () => {
    render(<Calendar linkTemplate={() => undefined} />)

    expect(screen.getByRole('navigation', { name: 'Kalender' })).toBeInTheDocument()
  })

  it('labels the navigation with a custom accessibleName', () => {
    render(<Calendar accessibleName="Activiteiten" linkTemplate={() => undefined} />)

    expect(screen.getByRole('navigation', { name: 'Activiteiten' })).toBeInTheDocument()
  })

  it('uses a custom accessibleNameId for the accessible name', () => {
    render(<Calendar accessibleNameId="custom-id" linkTemplate={() => undefined} />)

    expect(screen.getByRole('navigation')).toHaveAttribute('aria-labelledby', 'custom-id')
  })

  it('renders Kalender as visually hidden text', () => {
    render(<Calendar linkTemplate={() => undefined} />)

    expect(screen.getByText('Kalender')).toHaveClass('ams-visually-hidden')
  })

  it('renders accessibleName as visually hidden text', () => {
    render(<Calendar accessibleName="Activiteiten" linkTemplate={() => undefined} />)

    expect(screen.getByText('Activiteiten')).toHaveClass('ams-visually-hidden')
  })

  it('renders a custom link component', () => {
    const CustomLink = (linkProps: AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...linkProps} data-custom />

    render(<Calendar defaultMonth={june2026} linkComponent={CustomLink} linkTemplate={() => '/day'} />)

    expect(screen.getByRole('link', { name: 'maandag 15 juni 2026' })).toHaveAttribute('data-custom')
  })

  it('renders custom navigation button icons', () => {
    render(
      <Calendar
        linkTemplate={() => undefined}
        nextMonthButtonIcon={<svg className="custom-next-month" />}
        nextYearButtonIcon={<svg className="custom-next-year" />}
        previousMonthButtonIcon={<svg className="custom-previous-month" />}
        previousYearButtonIcon={<svg className="custom-previous-year" />}
      />,
    )

    const previousYear = screen.getByRole('button', { name: 'Vorig jaar' })
    const previousMonth = screen.getByRole('button', { name: 'Vorige maand' })
    const nextMonth = screen.getByRole('button', { name: 'Volgende maand' })
    const nextYear = screen.getByRole('button', { name: 'Volgend jaar' })

    expect(previousYear.querySelector('.custom-previous-year')).toBeInTheDocument()
    expect(previousMonth.querySelector('.custom-previous-month')).toBeInTheDocument()
    expect(nextMonth.querySelector('.custom-next-month')).toBeInTheDocument()
    expect(nextYear.querySelector('.custom-next-year')).toBeInTheDocument()
  })

  it('formats the month caption for locale ‘en-GB’', () => {
    render(<Calendar defaultMonth={june2026} linkTemplate={() => undefined} locale="en-GB" />)

    expect(screen.getByText('June 2026')).toBeInTheDocument()
  })

  it('formats the weekday names for locale ‘en-GB’', () => {
    render(<Calendar defaultMonth={june2026} linkTemplate={() => undefined} locale="en-GB" />)

    expect(screen.getByText('Mon')).toBeInTheDocument()
  })

  it('formats the accessible dates for locale ‘en-GB’', () => {
    render(<Calendar defaultMonth={june2026} linkTemplate={() => '/day'} locale="en-GB" />)

    expect(screen.getByRole('link', { name: /15 June 2026/ })).toBeInTheDocument()
  })
})
