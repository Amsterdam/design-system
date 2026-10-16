/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { Select } from './Select'

describe('Select', () => {
  it('renders', () => {
    render(<Select />)

    const component = screen.getByRole('combobox')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<Select />)

    const component = screen.getByRole('combobox')

    expect(component).toHaveClass('ams-select')
  })

  it('renders an extra class name', () => {
    render(<Select className="extra" />)

    const component = screen.getByRole('combobox')

    expect(component).toHaveClass('ams-select extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLSelectElement>()

    render(<Select ref={ref} />)

    const component = screen.getByRole('combobox')

    expect(ref.current).toBe(component)
  })

  it('renders its options', () => {
    render(
      <Select>
        <Select.Option value="a">Option A</Select.Option>
        <Select.Option value="b">Option B</Select.Option>
      </Select>,
    )

    const select = screen.getByRole('combobox')

    const option = screen.getByRole('option', {
      name: 'Option B',
    })

    expect(select).toContain(option)
  })

  it('is disabled when disabled', () => {
    render(<Select disabled />)

    const component = screen.getByRole('combobox')

    expect(component).toBeDisabled()
  })

  describe('invalid', () => {
    it('is not invalid by default', () => {
      render(<Select />)

      const component = screen.getByRole('combobox')

      expect(component).not.toBeInvalid()
    })

    it('is invalid when invalid', () => {
      render(<Select invalid />)

      const component = screen.getByRole('combobox')

      expect(component).toHaveAttribute('aria-invalid')
      expect(component).toBeInvalid()
    })

    it('omits aria-invalid when invalid is false', () => {
      render(<Select invalid={false} />)

      const component = screen.getByRole('combobox')

      expect(component).not.toHaveAttribute('aria-invalid')
    })
  })

  it('is not required by default', () => {
    render(<Select />)

    const component = screen.getByRole('combobox')

    expect(component).not.toBeRequired()
  })

  it('omits required when required is false', () => {
    render(<Select required={false} />)

    const component = screen.getByRole('combobox')

    expect(component).not.toHaveAttribute('required')
  })

  it('passes additional props', () => {
    render(<Select aria-hidden="false" data-test="data-test" id="id" />)

    const component = screen.getByRole('combobox')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })
})
