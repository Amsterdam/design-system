/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import type { DatePickerBodyProps } from './DatePickerBody'

import { DatePickerBody } from './DatePickerBody'

const march2026 = new Date(2026, 2, 1)

const renderBody = (locale = 'nl-NL', props: Partial<DatePickerBodyProps> = {}) =>
  render(
    <DatePickerBody
      captionId="caption"
      focusedDate={march2026}
      focusedDayRef={createRef<HTMLButtonElement>()}
      getBoundaryLabel={() => undefined}
      isDayDisabled={() => false}
      isDaySelected={() => false}
      locale={locale}
      month={march2026}
      onKeyDown={() => {}}
      onSelectDate={() => {}}
      {...props}
    />,
  )

describe('DatePickerBody', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders the design system class name', () => {
    renderBody()

    expect(screen.getByRole('grid')).toHaveClass('ams-date-picker__body')
  })

  it('renders the design system class name on the weekday names', () => {
    renderBody()

    screen.getAllByRole('columnheader').forEach((header) => {
      expect(header).toHaveClass('ams-date-picker__weekday')
    })
  })

  it('uses narrow weekday names for Arabic', () => {
    renderBody('ar-MA')

    const monday = new Date(2026, 5, 1)
    const narrow = new Intl.DateTimeFormat('ar-MA', { weekday: 'narrow' }).format(monday)

    expect(narrow).not.toBe(new Intl.DateTimeFormat('ar-MA', { weekday: 'short' }).format(monday))
    expect(screen.getAllByRole('columnheader')[0]).toHaveTextContent(narrow)
  })

  it('renders weeks of seven cells', () => {
    renderBody()

    // The first row holds the weekday headers; the remaining rows are weeks of dates.
    const weekRows = screen.getAllByRole('row').slice(1)

    weekRows.forEach((row) => {
      expect(within(row).getAllByRole('gridcell')).toHaveLength(7)
    })
  })

  it('leaves the days before the first of the month empty', () => {
    renderBody()

    // March 2026 starts on a Sunday, so its first week contains a single day button.
    const firstWeek = screen.getAllByRole('row')[1]

    expect(within(firstWeek).getAllByRole('button')).toHaveLength(1)
  })

  it('renders a button for each day of the month', () => {
    renderBody()

    expect(screen.getAllByRole('button')).toHaveLength(31)
  })

  it('marks today as the current date', () => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date(2026, 2, 14))

    renderBody()

    expect(screen.getByRole('button', { current: 'date' })).toHaveTextContent('14')
  })

  it('passes getBoundaryLabel to each day', () => {
    renderBody('nl-NL', { getBoundaryLabel: (date) => (date.getDate() === 10 ? 'startdatum' : undefined) })

    expect(screen.getByRole('button', { name: 'dinsdag 10 maart 2026, startdatum' })).toBeInTheDocument()
  })

  it('passes isDayDisabled to each day', () => {
    renderBody('nl-NL', { isDayDisabled: (date) => date.getDate() === 10 })

    expect(screen.getByRole('button', { name: 'dinsdag 10 maart 2026' })).toHaveAttribute('aria-disabled', 'true')
    expect(screen.getByRole('button', { name: 'woensdag 11 maart 2026' })).not.toHaveAttribute('aria-disabled')
  })

  it('passes isDaySelected to each day', () => {
    renderBody('nl-NL', { isDaySelected: (date) => date.getDate() === 10 })

    const selected = screen.getAllByRole('gridcell', { selected: true })

    expect(selected).toHaveLength(1)
    expect(selected[0]).toHaveTextContent('10')
  })

  it('omits aria-multiselectable by default', () => {
    renderBody()

    expect(screen.getByRole('grid')).not.toHaveAttribute('aria-multiselectable')
  })

  it('sets aria-multiselectable when multiselectable', () => {
    renderBody('nl-NL', { multiselectable: true })

    expect(screen.getByRole('grid')).toHaveAttribute('aria-multiselectable', 'true')
  })

  it('labels the grid with captionId', () => {
    renderBody()

    expect(screen.getByRole('grid')).toHaveAttribute('aria-labelledby', 'caption')
  })

  it('renders seven weekday column headers from Monday', () => {
    renderBody()

    const headers = screen.getAllByRole('columnheader')

    expect(headers).toHaveLength(7)
    expect(headers[0]).toHaveTextContent('ma')
    expect(headers[6]).toHaveTextContent('zo')
  })

  it('calls onSelectDate with the date when a day is clicked', async () => {
    const user = userEvent.setup()

    const onSelectDate = vi.fn()

    renderBody('nl-NL', { onSelectDate })

    await user.click(screen.getByRole('button', { name: 'dinsdag 10 maart 2026' }))

    expect(onSelectDate).toHaveBeenCalledWith(new Date(2026, 2, 10))
  })

  it('calls onKeyDown when a key is pressed in the grid', () => {
    const onKeyDown = vi.fn()

    renderBody('nl-NL', { onKeyDown })

    fireEvent.keyDown(screen.getByRole('grid'), { key: 'ArrowRight' })

    expect(onKeyDown).toHaveBeenCalledOnce()
  })

  it('holds the tab stop on focusedDate', () => {
    renderBody('nl-NL', { focusedDate: new Date(2026, 2, 10) })

    expect(screen.getByRole('button', { name: 'dinsdag 10 maart 2026' })).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('button', { name: 'woensdag 11 maart 2026' })).toHaveAttribute('tabindex', '-1')
  })

  it('points focusedDayRef to the button of focusedDate', () => {
    const focusedDayRef = createRef<HTMLButtonElement>()

    renderBody('nl-NL', { focusedDate: new Date(2026, 2, 10), focusedDayRef })

    expect(focusedDayRef.current).toBe(screen.getByRole('button', { name: 'dinsdag 10 maart 2026' }))
  })
})
