/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { StarIcon } from '@amsterdam/design-system-react-icons'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { Checkbox } from './Checkbox'

describe('Checkbox', () => {
  it('renders', () => {
    const { container } = render(<Checkbox />)

    const wrapper = container.querySelector(':only-child')
    const input = screen.getByRole('checkbox')
    const label = container.querySelector('label')

    expect(wrapper).toBeInTheDocument()
    expect(wrapper).toBeVisible()
    expect(input).toBeInTheDocument()
    expect(input).toBeVisible()
    expect(label).toBeInTheDocument()
    expect(label).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<Checkbox />)

    const wrapper = container.querySelector(':only-child')
    const input = screen.getByRole('checkbox')
    const label = container.querySelector('label')

    expect(wrapper).toHaveClass('ams-checkbox')
    expect(input).toHaveClass('ams-checkbox__input')
    expect(label).toHaveClass('ams-checkbox__label')
  })

  it('renders an extra class name', () => {
    const { container } = render(<Checkbox className="extra" />)

    const wrapper = container.querySelector(':only-child')

    expect(wrapper).toHaveClass('ams-checkbox extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLInputElement>()

    render(<Checkbox ref={ref} />)

    const input = screen.getByRole('checkbox')

    expect(ref.current).toBe(input)
  })

  it('passes additional props', () => {
    render(<Checkbox aria-hidden="false" data-test="data-test" id="id" />)

    const component = screen.getByRole('checkbox')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  describe('checked', () => {
    it('is not checked by default', () => {
      render(<Checkbox />)

      const input = screen.getByRole('checkbox')

      expect(input).not.toBeChecked()
    })

    it('is checked when checked', () => {
      const handleChange = () => {}
      render(<Checkbox checked onChange={handleChange} />)

      const input = screen.getByRole('checkbox')

      expect(input).toBeChecked()
    })
  })

  describe('indeterminate', () => {
    it('is not indeterminate by default', () => {
      render(<Checkbox />)

      const input = screen.getByRole('checkbox')

      expect(input).not.toBePartiallyChecked()
    })

    it('is indeterminate when indeterminate', () => {
      render(<Checkbox indeterminate />)

      const input = screen.getByRole('checkbox')

      expect(input).toBePartiallyChecked()
    })
  })

  describe('invalid', () => {
    it('is not invalid by default', () => {
      render(<Checkbox />)

      const input = screen.getByRole('checkbox')

      expect(input).not.toBeInvalid()
    })

    it('is invalid when invalid', () => {
      render(<Checkbox invalid />)

      const input = screen.getByRole('checkbox')

      expect(input).toHaveAttribute('aria-invalid')
      expect(input).toBeInvalid()
    })

    it('omits aria-invalid when invalid is false', () => {
      render(<Checkbox invalid={false} />)

      const input = screen.getByRole('checkbox')

      expect(input).not.toHaveAttribute('aria-invalid')
    })
  })

  describe('disabled', () => {
    it('is not disabled by default', () => {
      render(<Checkbox />)

      const input = screen.getByRole('checkbox')

      expect(input).not.toBeDisabled()
    })

    it('is disabled when disabled', () => {
      render(<Checkbox disabled />)

      const input = screen.getByRole('checkbox')

      expect(input).toBeDisabled()
    })
  })

  describe('disabled and invalid', () => {
    it('is disabled and invalid when disabled and invalid', () => {
      render(<Checkbox disabled invalid />)

      const input = screen.getByRole('checkbox')

      expect(input).toBeDisabled()
      expect(input).toBeInvalid()
    })
  })

  it('calls onChange when clicked', async () => {
    const user = userEvent.setup()

    const handleChange = vi.fn()

    render(<Checkbox onChange={handleChange} />)

    const input = screen.getByRole('checkbox')

    await user.click(input)

    expect(handleChange).toHaveBeenCalled()
  })

  it('does not call onChange when disabled', async () => {
    const user = userEvent.setup()

    const handleChange = vi.fn()

    render(<Checkbox disabled onChange={handleChange} />)

    const input = screen.getByRole('checkbox')

    await user.click(input)

    expect(handleChange).not.toHaveBeenCalled()
  })

  it('calls onChange when its label is clicked', async () => {
    const user = userEvent.setup()

    const handleChange = vi.fn()

    render(<Checkbox onChange={handleChange}>Label</Checkbox>)

    await user.click(screen.getByText('Label'))

    expect(handleChange).toHaveBeenCalled()
  })

  it('uses a custom id', async () => {
    const user = userEvent.setup()

    const handleChange = vi.fn()

    render(
      <Checkbox id="test-id" onChange={handleChange}>
        Label
      </Checkbox>,
    )

    const input = screen.getByRole('checkbox')

    expect(input).toHaveAttribute('id', 'test-id')

    await user.click(screen.getByText('Label'))

    expect(handleChange).toHaveBeenCalled()
  })

  it('renders a custom icon', () => {
    const { container } = render(<Checkbox icon={<StarIcon className="test-class" />} />)

    const icon = container.querySelector('svg')

    expect(icon).toHaveClass('test-class')
  })
})
