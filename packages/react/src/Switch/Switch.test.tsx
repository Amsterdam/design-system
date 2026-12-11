/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { Switch } from './Switch'

describe('Switch', () => {
  it('renders', () => {
    render(<Switch />)

    const switchElement = screen.getByRole('switch')

    expect(switchElement).toBeInTheDocument()
    expect(switchElement).not.toBeChecked()
  })

  it('renders the design system class name', () => {
    const { container } = render(<Switch />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-switch')
  })

  it('renders an extra class name', () => {
    const { container } = render(<Switch className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-switch extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLInputElement>()

    render(<Switch ref={ref} />)

    const switchElement = screen.getByRole('switch')

    expect(ref.current).toBe(switchElement)
  })

  it('passes additional props', () => {
    render(<Switch aria-hidden="false" data-test="data-test" id="id" />)

    const component = screen.getByRole('switch')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('is not disabled by default', () => {
    render(<Switch />)

    const switchElement = screen.getByRole('switch')

    expect(switchElement).not.toBeDisabled()
  })

  it('is checked when clicked', async () => {
    const user = userEvent.setup()

    render(<Switch />)

    const switchElement = screen.getByRole('switch')

    expect(switchElement).not.toBeChecked()

    await user.click(switchElement)

    expect(switchElement).toBeChecked()
  })

  it('calls onChange when clicked', async () => {
    const user = userEvent.setup()

    const handleChange = vi.fn()

    render(<Switch onChange={handleChange} />)

    const switchElement = screen.getByRole('switch')

    await user.click(switchElement)

    expect(handleChange).toHaveBeenCalled()
  })

  it('does not call onChange when disabled', async () => {
    const user = userEvent.setup()

    const handleChange = vi.fn()

    render(<Switch disabled onChange={handleChange} />)

    const switchElement = screen.getByRole('switch')

    await user.click(switchElement)

    expect(handleChange).not.toHaveBeenCalled()
  })

  it('calls onChange when its label is clicked', async () => {
    const user = userEvent.setup()

    const handleChange = vi.fn()

    const MockImpl = () => {
      return (
        <>
          <label htmlFor="switch-label">Label</label>
          <Switch id="switch-label" onChange={handleChange} />
        </>
      )
    }

    render(<MockImpl />)
    const label = screen.getByText('Label')

    await user.click(label)

    expect(handleChange).toHaveBeenCalled()
  })
})
