/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { DatePickerDay } from './DatePickerDay'

const saturday14March2026 = new Date(2026, 2, 14)

const defaultProps = {
  date: saturday14March2026,
  isCurrent: false,
  isDisabled: false,
  isFocused: false,
  isSelected: false,
  locale: 'nl-NL',
  onSelect: () => {},
}

describe('DatePickerDay', () => {
  it('renders the design system class name on the cell', () => {
    render(<DatePickerDay {...defaultProps} />)

    expect(screen.getByRole('gridcell')).toHaveClass('ams-date-picker__cell')
  })

  it('renders the design system class name on the button', () => {
    render(<DatePickerDay {...defaultProps} />)

    expect(screen.getByRole('button')).toHaveClass('ams-date-picker__day')
  })

  it('renders no current class name by default', () => {
    render(<DatePickerDay {...defaultProps} />)

    expect(screen.getByRole('button')).not.toHaveClass('ams-date-picker__day--current')
  })

  it('renders the class name when isCurrent', () => {
    render(<DatePickerDay {...defaultProps} isCurrent />)

    expect(screen.getByRole('button')).toHaveClass('ams-date-picker__day--current')
  })

  it('renders the day number and names the button with the full date', () => {
    render(<DatePickerDay {...defaultProps} />)

    expect(screen.getByText('14')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'zaterdag 14 maart 2026' })).toBeInTheDocument()
  })

  it('appends boundaryLabel to the accessible name', () => {
    render(<DatePickerDay {...defaultProps} boundaryLabel="startdatum" />)

    expect(screen.getByRole('button', { name: 'zaterdag 14 maart 2026, startdatum' })).toBeInTheDocument()
  })

  it('formats the visible day number for the locale', () => {
    render(<DatePickerDay {...defaultProps} locale="ar-EG" />)

    // ar-EG uses Arabic-Indic digits, so the visible number and the announced date agree.
    expect(screen.getByText('١٤')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'السبت، ١٤ مارس ٢٠٢٦' })).toBeInTheDocument()
  })

  it('joins boundaryLabel with an Arabic comma for Arabic', () => {
    render(<DatePickerDay {...defaultProps} boundaryLabel="تاريخ البدء" locale="ar-EG" />)

    // U+060C keeps the appended label consistent with the comma inside the Arabic date.
    expect(screen.getByRole('button', { name: 'السبت، ١٤ مارس ٢٠٢٦، تاريخ البدء' })).toBeInTheDocument()
  })

  it('sets type ‘button’', () => {
    render(<DatePickerDay {...defaultProps} />)

    expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
  })

  it('sets aria-hidden on the day number', () => {
    render(<DatePickerDay {...defaultProps} />)

    expect(screen.getByText('14')).toHaveAttribute('aria-hidden', 'true')
  })

  it('renders the full date as visually hidden text', () => {
    render(<DatePickerDay {...defaultProps} />)

    expect(screen.getByText('zaterdag 14 maart 2026')).toHaveClass('ams-visually-hidden')
  })

  it('renders boundaryLabel as part of the visually hidden text', () => {
    render(<DatePickerDay {...defaultProps} boundaryLabel="startdatum" />)

    expect(screen.getByText('zaterdag 14 maart 2026, startdatum')).toHaveClass('ams-visually-hidden')
  })

  it('points focusedDayRef to the button', () => {
    const focusedDayRef = createRef<HTMLButtonElement>()

    render(<DatePickerDay {...defaultProps} focusedDayRef={focusedDayRef} />)

    expect(focusedDayRef.current).toBe(screen.getByRole('button'))
  })

  it('omits aria-current by default', () => {
    render(<DatePickerDay {...defaultProps} />)

    expect(screen.getByRole('button')).not.toHaveAttribute('aria-current')
  })

  it('sets aria-current for today', () => {
    render(<DatePickerDay {...defaultProps} isCurrent />)

    expect(screen.getByRole('button')).toHaveAttribute('aria-current', 'date')
  })

  it('holds the tab stop only when focused', () => {
    const { rerender } = render(<DatePickerDay {...defaultProps} isFocused />)

    expect(screen.getByRole('button')).toHaveAttribute('tabindex', '0')

    rerender(<DatePickerDay {...defaultProps} isFocused={false} />)

    expect(screen.getByRole('button')).toHaveAttribute('tabindex', '-1')
  })

  it('sets aria-selected ‘false’ by default', () => {
    render(<DatePickerDay {...defaultProps} />)

    expect(screen.getByRole('gridcell')).toHaveAttribute('aria-selected', 'false')
  })

  it('sets aria-selected when isSelected', () => {
    render(<DatePickerDay {...defaultProps} isSelected />)

    expect(screen.getByRole('gridcell')).toHaveAttribute('aria-selected', 'true')
  })

  it('omits aria-disabled by default', () => {
    render(<DatePickerDay {...defaultProps} />)

    expect(screen.getByRole('button')).not.toHaveAttribute('aria-disabled')
  })

  it('disables the button when isDisabled', () => {
    render(<DatePickerDay {...defaultProps} isDisabled />)

    expect(screen.getByRole('button')).toHaveAttribute('aria-disabled', 'true')
  })

  it('calls onSelect when clicked', async () => {
    const user = userEvent.setup()

    const onSelect = vi.fn()

    render(<DatePickerDay {...defaultProps} onSelect={onSelect} />)

    await user.click(screen.getByRole('button', { name: 'zaterdag 14 maart 2026' }))

    expect(onSelect).toHaveBeenCalledWith(saturday14March2026)
  })
})
