/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { StarIcon } from '@amsterdam/design-system-react-icons'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { Radio } from './Radio'

describe('Radio', () => {
  it('renders', () => {
    const { container } = render(<Radio />)

    const wrapper = container.querySelector(':only-child')
    const input = screen.getByRole('radio')
    const label = container.querySelector('label')

    expect(wrapper).toBeInTheDocument()
    expect(wrapper).toBeVisible()
    expect(input).toBeInTheDocument()
    expect(input).toBeVisible()
    expect(label).toBeInTheDocument()
    expect(label).toBeVisible()
  })

  it('renders the design system class names', () => {
    const { container } = render(<Radio />)

    const wrapper = container.querySelector(':only-child')
    const input = screen.getByRole('radio')
    const label = container.querySelector('label')
    const circle = container.querySelector('.ams-radio__circle')
    const indicator = container.querySelector('.ams-radio__checked-indicator')

    expect(wrapper).toHaveClass('ams-radio')
    expect(input).toHaveClass('ams-radio__input')
    expect(label).toHaveClass('ams-radio__label')
    expect(circle).toBeInTheDocument()
    expect(indicator).toBeInTheDocument()
  })

  it('renders an extra class name', () => {
    const { container } = render(<Radio className="extra" />)

    const wrapper = container.querySelector(':only-child')

    expect(wrapper).toHaveClass('ams-radio extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLInputElement>()

    render(<Radio ref={ref} />)

    const input = screen.getByRole('radio')

    expect(ref.current).toBe(input)
  })

  it('passes additional props', () => {
    render(<Radio aria-hidden={false} data-test="data-test" id="id" />)

    const input = screen.getByRole('radio')

    expect(input).toHaveAttribute('aria-hidden', 'false')
    expect(input).toHaveAttribute('id', 'id')
    expect(input).toHaveAttribute('data-test', 'data-test')
  })

  describe('checked', () => {
    it('is not checked by default', () => {
      render(<Radio />)

      const input = screen.getByRole('radio')

      expect(input).not.toBeChecked()
    })

    it('is checked when checked', () => {
      const handleChange = () => {}
      render(<Radio checked onChange={handleChange} />)

      const input = screen.getByRole('radio')

      expect(input).toBeChecked()
    })
  })

  describe('invalid', () => {
    it('is not invalid by default', () => {
      render(<Radio />)

      const input = screen.getByRole('radio')

      expect(input).not.toBeInvalid()
    })

    it('is invalid when invalid', () => {
      render(<Radio invalid />)

      const input = screen.getByRole('radio')

      expect(input).toHaveAttribute('aria-invalid')
      expect(input).toBeInvalid()
    })

    it('omits aria-invalid when invalid is false', () => {
      render(<Radio invalid={false} />)

      const input = screen.getByRole('radio')

      expect(input).not.toHaveAttribute('aria-invalid')
    })
  })

  describe('disabled', () => {
    it('is not disabled by default', () => {
      render(<Radio />)

      const input = screen.getByRole('radio')

      expect(input).not.toBeDisabled()
    })

    it('is disabled when disabled', () => {
      render(<Radio disabled />)

      const input = screen.getByRole('radio')

      expect(input).toBeDisabled()
    })
  })

  describe('disabled and invalid', () => {
    it('is disabled and invalid when disabled and invalid', () => {
      render(<Radio disabled invalid />)

      const input = screen.getByRole('radio')

      expect(input).toBeDisabled()
      expect(input).toBeInvalid()
    })
  })

  it('calls onChange when clicked', async () => {
    const user = userEvent.setup()

    const handleChange = vi.fn()

    render(<Radio onChange={handleChange} />)

    const input = screen.getByRole('radio')

    await user.click(input)

    expect(handleChange).toHaveBeenCalled()
  })

  it('does not call onChange when disabled', async () => {
    const user = userEvent.setup()

    const handleChange = vi.fn()

    render(<Radio disabled onChange={handleChange} />)

    const input = screen.getByRole('radio')

    await user.click(input)

    expect(handleChange).not.toHaveBeenCalled()
  })

  it('calls onChange when its label is clicked', async () => {
    const user = userEvent.setup()

    const handleChange = vi.fn()

    render(<Radio onChange={handleChange}>Label</Radio>)

    await user.click(screen.getByText('Label'))

    expect(handleChange).toHaveBeenCalled()
  })

  it('uses a custom id', async () => {
    const user = userEvent.setup()

    const handleChange = vi.fn()

    render(
      <Radio id="test-id" onChange={handleChange}>
        Label
      </Radio>,
    )

    const input = screen.getByRole('radio')

    expect(input).toHaveAttribute('id', 'test-id')

    await user.click(screen.getByText('Label'))

    expect(handleChange).toHaveBeenCalled()
  })

  it('renders a custom icon', () => {
    const { container } = render(<Radio icon={<StarIcon className="test-class" />} />)

    const icon = container.querySelector('svg')

    expect(icon).toHaveClass('test-class')
  })
})
