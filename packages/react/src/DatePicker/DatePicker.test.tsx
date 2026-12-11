/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import type { DateRange } from './DatePicker'

import { DatePicker } from './DatePicker'

const march2026 = new Date(2026, 2, 1)
const noop = () => {}

describe('DatePicker', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date(2026, 5, 4)) // 4 June 2026
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders', () => {
    render(<DatePicker defaultMonth={march2026} onChange={noop} value={null} />)

    const grid = screen.getByRole('grid')

    expect(grid).toBeInTheDocument()
    expect(grid).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<DatePicker defaultMonth={march2026} onChange={noop} value={null} />)

    expect(container.querySelector(':only-child')).toHaveClass('ams-date-picker')
  })

  it('renders an extra class name', () => {
    const { container } = render(<DatePicker className="extra" defaultMonth={march2026} onChange={noop} value={null} />)

    expect(container.querySelector(':only-child')).toHaveClass('ams-date-picker extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()

    const { container } = render(<DatePicker defaultMonth={march2026} onChange={noop} ref={ref} value={null} />)

    expect(ref.current).toBe(container.querySelector(':only-child'))
  })

  it('passes additional props', () => {
    const { container } = render(
      <DatePicker data-test="data-test" defaultMonth={march2026} id="id" onChange={noop} value={null} />,
    )

    const root = container.querySelector(':only-child')

    expect(root).toHaveAttribute('id', 'id')
    expect(root).toHaveAttribute('data-test', 'data-test')
  })

  it('names the grid after the month caption', () => {
    render(<DatePicker defaultMonth={march2026} onChange={noop} value={null} />)

    expect(screen.getByRole('grid', { name: 'maart 2026' })).toBeInTheDocument()
  })

  it('shows defaultMonth', () => {
    render(<DatePicker defaultMonth={march2026} onChange={noop} value={null} />)

    expect(screen.getByText('maart 2026')).toBeInTheDocument()
  })

  it('renders a custom rangeStartAccessibleName', () => {
    const value: DateRange = { start: new Date(2026, 2, 10), end: new Date(2026, 2, 16) }

    render(
      <DatePicker
        defaultMonth={march2026}
        mode="range"
        onChange={noop}
        rangeStartAccessibleName="from"
        value={value}
      />,
    )

    expect(screen.getByRole('button', { name: 'dinsdag 10 maart 2026, from' })).toBeInTheDocument()
  })

  it('renders a custom rangeEndAccessibleName', () => {
    const value: DateRange = { start: new Date(2026, 2, 10), end: new Date(2026, 2, 16) }

    render(
      <DatePicker defaultMonth={march2026} mode="range" onChange={noop} rangeEndAccessibleName="until" value={value} />,
    )

    expect(screen.getByRole('button', { name: 'maandag 16 maart 2026, until' })).toBeInTheDocument()
  })

  it('shows the current month by default', () => {
    render(<DatePicker onChange={noop} value={null} />)

    expect(screen.getByText('juni 2026')).toBeInTheDocument()
  })

  it('renders custom navigation button labels', () => {
    render(
      <DatePicker
        defaultMonth={march2026}
        nextMonthButtonLabel="Next month"
        nextYearButtonLabel="Next year"
        onChange={noop}
        previousMonthButtonLabel="Previous month"
        previousYearButtonLabel="Previous year"
        value={null}
      />,
    )

    expect(screen.getByRole('button', { name: 'Previous year' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Previous month' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Next month' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Next year' })).toBeInTheDocument()
  })

  it('selects a date when clicked', async () => {
    const user = userEvent.setup()

    const onChange = vi.fn()

    render(<DatePicker defaultMonth={march2026} onChange={onChange} value={null} />)

    await user.click(screen.getByRole('button', { name: 'zaterdag 14 maart 2026' }))

    expect(onChange).toHaveBeenCalledWith(new Date(2026, 2, 14))
  })

  it('moves the tab stop to a clicked date', () => {
    render(<DatePicker defaultMonth={march2026} onChange={noop} value={null} />)

    const day = screen.getByRole('button', { name: 'zaterdag 14 maart 2026' })
    // eslint-disable-next-line testing-library/prefer-user-event
    fireEvent.click(day)

    expect(day).toHaveFocus()
    expect(day).toHaveAttribute('tabindex', '0')

    fireEvent.keyDown(screen.getByRole('grid'), { key: 'ArrowRight' })
    expect(screen.getByRole('button', { name: 'zondag 15 maart 2026' })).toHaveFocus()
  })

  it('marks the selected date in the grid', () => {
    render(<DatePicker defaultMonth={march2026} onChange={noop} value={new Date(2026, 2, 14)} />)

    const selected = screen.getAllByRole('gridcell', { selected: true })

    expect(selected).toHaveLength(1)
    expect(selected[0]).toHaveTextContent('14')
  })

  it('selects a range from two clicks in range mode', async () => {
    const user = userEvent.setup()

    const onChange = vi.fn()

    render(<DatePicker defaultMonth={march2026} mode="range" onChange={onChange} value={{ start: null, end: null }} />)

    await user.click(screen.getByRole('button', { name: 'dinsdag 10 maart 2026' }))

    expect(onChange).toHaveBeenCalledWith({ start: new Date(2026, 2, 10), end: null })
  })

  it('sets aria-multiselectable only in range mode', () => {
    const { rerender } = render(<DatePicker defaultMonth={march2026} onChange={noop} value={null} />)

    expect(screen.getByRole('grid')).not.toHaveAttribute('aria-multiselectable')

    rerender(<DatePicker defaultMonth={march2026} mode="range" onChange={noop} value={{ start: null, end: null }} />)

    expect(screen.getByRole('grid')).toHaveAttribute('aria-multiselectable', 'true')
  })

  it('names the start and end dates of a range only', () => {
    const value: DateRange = { start: new Date(2026, 2, 10), end: new Date(2026, 2, 16) }

    render(<DatePicker defaultMonth={march2026} mode="range" onChange={noop} value={value} />)

    expect(screen.getByRole('button', { name: 'dinsdag 10 maart 2026, startdatum' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'maandag 16 maart 2026, einddatum' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'donderdag 12 maart 2026' })).toBeInTheDocument()
  })

  it('names a single-day range as both start and end', () => {
    const sameDay = new Date(2026, 2, 10)
    const value: DateRange = { start: sameDay, end: sameDay }

    render(<DatePicker defaultMonth={march2026} mode="range" onChange={noop} value={value} />)

    expect(screen.getByRole('button', { name: 'dinsdag 10 maart 2026, startdatum, einddatum' })).toBeInTheDocument()
  })

  it('calls onChange with the range when the second date is clicked', async () => {
    const user = userEvent.setup()

    const onChange = vi.fn()
    const value: DateRange = { start: new Date(2026, 2, 10), end: null }

    render(<DatePicker defaultMonth={march2026} mode="range" onChange={onChange} value={value} />)

    await user.click(screen.getByRole('button', { name: 'donderdag 12 maart 2026' }))

    expect(onChange).toHaveBeenCalledWith({ start: new Date(2026, 2, 10), end: new Date(2026, 2, 12) })
  })

  it('restarts the range when the second click is before the start', async () => {
    const user = userEvent.setup()

    const onChange = vi.fn()
    const value: DateRange = { start: new Date(2026, 2, 10), end: null }

    render(<DatePicker defaultMonth={march2026} mode="range" onChange={onChange} value={value} />)

    await user.click(screen.getByRole('button', { name: 'donderdag 5 maart 2026' }))

    expect(onChange).toHaveBeenCalledWith({ start: new Date(2026, 2, 5), end: null })
  })

  it('marks every date within the selected range', () => {
    const value: DateRange = { start: new Date(2026, 2, 10), end: new Date(2026, 2, 12) }

    render(<DatePicker defaultMonth={march2026} mode="range" onChange={noop} value={value} />)

    expect(screen.getAllByRole('gridcell', { selected: true })).toHaveLength(3)
  })

  it('renders custom navigation button icons', () => {
    render(
      <DatePicker
        defaultMonth={march2026}
        nextMonthButtonIcon={<svg className="custom-next-month" />}
        nextYearButtonIcon={<svg className="custom-next-year" />}
        onChange={noop}
        previousMonthButtonIcon={<svg className="custom-previous-month" />}
        previousYearButtonIcon={<svg className="custom-previous-year" />}
        value={null}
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

  it('joins the start and end labels with the locale list separator', () => {
    const day = new Date(2026, 2, 10)

    render(
      <DatePicker
        defaultMonth={march2026}
        locale="ar-MA"
        mode="range"
        onChange={noop}
        rangeEndAccessibleName="تاريخ الانتهاء"
        rangeStartAccessibleName="تاريخ البدء"
        value={{ start: day, end: day }}
      />,
    )

    // The Arabic comma (U+060C) joins both the date and the two labels consistently.
    expect(
      screen.getByRole('button', { name: 'الثلاثاء، 10 مارس 2026، تاريخ البدء، تاريخ الانتهاء' }),
    ).toBeInTheDocument()
  })

  it('formats the month caption for locale ‘en-GB’', () => {
    render(<DatePicker defaultMonth={march2026} locale="en-GB" onChange={noop} value={null} />)

    expect(screen.getByText('March 2026')).toBeInTheDocument()
  })

  it('formats the accessible dates for locale ‘en-GB’', () => {
    render(<DatePicker defaultMonth={march2026} locale="en-GB" onChange={noop} value={null} />)

    expect(screen.getByRole('button', { name: /14 March 2026/ })).toBeInTheDocument()
  })

  it('does not select a disabled date', async () => {
    const user = userEvent.setup()

    const onChange = vi.fn()

    render(
      <DatePicker
        defaultMonth={march2026}
        isDateDisabled={(date) => date.getDate() === 14}
        onChange={onChange}
        value={null}
      />,
    )

    const day = screen.getByRole('button', { name: 'zaterdag 14 maart 2026' })

    expect(day).toHaveAttribute('aria-disabled', 'true')

    await user.click(day)

    expect(onChange).not.toHaveBeenCalled()
  })

  it('does not select a date before minDate', async () => {
    const user = userEvent.setup()

    const onChange = vi.fn()

    render(<DatePicker defaultMonth={march2026} minDate={new Date(2026, 2, 10)} onChange={onChange} value={null} />)

    const day = screen.getByRole('button', { name: 'maandag 9 maart 2026' })

    await user.click(day)

    expect(day).toHaveAttribute('aria-disabled', 'true')
    expect(onChange).not.toHaveBeenCalled()
  })

  it('does not select a date after maxDate', async () => {
    const user = userEvent.setup()

    const onChange = vi.fn()

    render(<DatePicker defaultMonth={march2026} maxDate={new Date(2026, 2, 10)} onChange={onChange} value={null} />)

    const day = screen.getByRole('button', { name: 'woensdag 11 maart 2026' })

    await user.click(day)

    expect(day).toHaveAttribute('aria-disabled', 'true')
    expect(onChange).not.toHaveBeenCalled()
  })

  it('does not disable the navigation buttons without minDate and maxDate', () => {
    render(<DatePicker defaultMonth={march2026} onChange={noop} value={null} />)

    screen
      .getAllByRole('button', { name: /^(Vorig jaar|Vorige maand|Volgende maand|Volgend jaar)$/ })
      .forEach((button) => {
        expect(button).toBeEnabled()
      })
  })

  it('disables only the previous buttons at minDate', () => {
    render(<DatePicker defaultMonth={march2026} minDate={new Date(2026, 2, 1)} onChange={noop} value={null} />)

    expect(screen.getByRole('button', { name: 'Vorig jaar' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Vorige maand' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Volgende maand' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Volgend jaar' })).toBeEnabled()
  })

  it('disables only the next buttons at maxDate', () => {
    render(<DatePicker defaultMonth={march2026} maxDate={new Date(2026, 2, 31)} onChange={noop} value={null} />)

    expect(screen.getByRole('button', { name: 'Vorig jaar' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Vorige maand' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Volgende maand' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Volgend jaar' })).toBeDisabled()
  })

  it('disables only the previous year button for minDate last month', () => {
    render(<DatePicker defaultMonth={march2026} minDate={new Date(2026, 1, 15)} onChange={noop} value={null} />)

    expect(screen.getByRole('button', { name: 'Vorig jaar' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Vorige maand' })).toBeEnabled()
  })

  it('disables only the next year button for maxDate next month', () => {
    render(<DatePicker defaultMonth={march2026} maxDate={new Date(2026, 3, 15)} onChange={noop} value={null} />)

    expect(screen.getByRole('button', { name: 'Volgend jaar' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Volgende maand' })).toBeEnabled()
  })

  it('disables the navigation buttons beyond minDate and maxDate', () => {
    render(
      <DatePicker
        defaultMonth={march2026}
        maxDate={new Date(2026, 2, 31)}
        minDate={new Date(2026, 2, 1)}
        onChange={noop}
        value={null}
      />,
    )

    expect(screen.getByRole('button', { name: 'Vorige maand' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Vorig jaar' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Volgende maand' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Volgend jaar' })).toBeDisabled()
  })

  it('moves focus with the arrow keys', () => {
    render(<DatePicker defaultMonth={march2026} onChange={noop} value={null} />)

    fireEvent.keyDown(screen.getByRole('grid'), { key: 'ArrowRight' })
    expect(screen.getByRole('button', { name: 'maandag 2 maart 2026' })).toHaveFocus()

    fireEvent.keyDown(screen.getByRole('grid'), { key: 'ArrowDown' })
    expect(screen.getByRole('button', { name: 'maandag 9 maart 2026' })).toHaveFocus()
  })

  it('changes the month when the arrow keys cross a month boundary', () => {
    render(<DatePicker defaultMonth={march2026} onChange={noop} value={new Date(2026, 2, 31)} />)

    fireEvent.keyDown(screen.getByRole('grid'), { key: 'ArrowRight' })

    expect(screen.getByText('april 2026')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'woensdag 1 april 2026' })).toHaveFocus()
  })

  it('moves focus to the week start and end with Home and End', () => {
    render(<DatePicker defaultMonth={march2026} onChange={noop} value={new Date(2026, 2, 18)} />)

    fireEvent.keyDown(screen.getByRole('grid'), { key: 'Home' })
    expect(screen.getByRole('button', { name: 'maandag 16 maart 2026' })).toHaveFocus()

    fireEvent.keyDown(screen.getByRole('grid'), { key: 'End' })
    expect(screen.getByRole('button', { name: 'zondag 22 maart 2026' })).toHaveFocus()
  })

  it('moves by month and year with Page Up and Page Down', () => {
    render(<DatePicker defaultMonth={march2026} onChange={noop} value={new Date(2026, 2, 15)} />)

    fireEvent.keyDown(screen.getByRole('grid'), { key: 'PageDown' })
    expect(screen.getByText('april 2026')).toBeInTheDocument()

    fireEvent.keyDown(screen.getByRole('grid'), { key: 'PageDown', shiftKey: true })
    expect(screen.getByText('april 2027')).toBeInTheDocument()
  })

  it('selects the focused date with Enter and Space', () => {
    const onChange = vi.fn()

    render(<DatePicker defaultMonth={march2026} onChange={onChange} value={null} />)

    fireEvent.keyDown(screen.getByRole('grid'), { key: 'Enter' })
    expect(onChange).toHaveBeenCalledWith(new Date(2026, 2, 1))

    fireEvent.keyDown(screen.getByRole('grid'), { key: ' ' })
    expect(onChange).toHaveBeenCalledTimes(2)
  })

  it('does not move focus past minDate', () => {
    render(
      <DatePicker
        defaultMonth={march2026}
        minDate={new Date(2026, 2, 1)}
        onChange={noop}
        value={new Date(2026, 2, 1)}
      />,
    )

    const day = screen.getByRole('button', { name: 'zondag 1 maart 2026' })
    day.focus()

    fireEvent.keyDown(day, { key: 'ArrowLeft' })

    expect(screen.getByText('maart 2026')).toBeInTheDocument()
    expect(day).toHaveFocus()
  })

  it('does not move focus past maxDate', () => {
    render(
      <DatePicker
        defaultMonth={march2026}
        maxDate={new Date(2026, 2, 31)}
        onChange={noop}
        value={new Date(2026, 2, 31)}
      />,
    )

    const day = screen.getByRole('button', { name: 'dinsdag 31 maart 2026' })
    day.focus()

    fireEvent.keyDown(day, { key: 'ArrowRight' })

    expect(screen.getByText('maart 2026')).toBeInTheDocument()
    expect(day).toHaveFocus()
  })

  it('ignores other keys', () => {
    render(<DatePicker defaultMonth={march2026} onChange={noop} value={null} />)

    fireEvent.keyDown(screen.getByRole('grid'), { key: 'a' })

    expect(screen.getByText('maart 2026')).toBeInTheDocument()
  })

  it('does not move focus on mount', () => {
    render(<DatePicker defaultMonth={march2026} onChange={noop} value={null} />)

    expect(document.body).toHaveFocus()
  })

  it('focuses and marks today when the current month is shown', () => {
    render(<DatePicker defaultMonth={new Date(2026, 5, 1)} onChange={noop} value={null} />)

    const today = screen.getByRole('button', { name: 'donderdag 4 juni 2026' })

    expect(today).toHaveAttribute('tabindex', '0')
    expect(today).toHaveAttribute('aria-current', 'date')
  })

  it('keeps the tab stop on a valid day after navigating by month', async () => {
    const user = userEvent.setup()

    render(<DatePicker defaultMonth={march2026} onChange={noop} value={new Date(2026, 2, 31)} />)

    const nextMonthButton = screen.getByRole('button', { name: 'Volgende maand' })

    await user.click(nextMonthButton)

    expect(screen.getByText('april 2026')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'donderdag 30 april 2026' })).toHaveAttribute('tabindex', '0')
    expect(nextMonthButton).toHaveFocus()
  })
})
