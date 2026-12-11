/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { fireEvent, render, screen } from '@testing-library/react'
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

  it('sets aria-selected when isSelected', () => {
    render(<DatePickerDay {...defaultProps} isSelected />)

    expect(screen.getByRole('gridcell')).toHaveAttribute('aria-selected', 'true')
  })

  it('disables the button when isDisabled', () => {
    render(<DatePickerDay {...defaultProps} isDisabled />)

    expect(screen.getByRole('button')).toHaveAttribute('aria-disabled', 'true')
  })

  it('calls onSelect when clicked', () => {
    const onSelect = vi.fn()

    render(<DatePickerDay {...defaultProps} onSelect={onSelect} />)

    fireEvent.click(screen.getByRole('button', { name: 'zaterdag 14 maart 2026' }))

    expect(onSelect).toHaveBeenCalledWith(saturday14March2026)
  })
})
