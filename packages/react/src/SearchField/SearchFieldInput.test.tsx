/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, useState } from 'react'
import { describe, expect, it } from 'vitest'

import { SearchFieldInput } from './SearchFieldInput'

describe('SearchField.Input', () => {
  it('renders', () => {
    render(<SearchFieldInput />)

    const component = screen.getByRole('searchbox', { name: 'Zoeken' })

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<SearchFieldInput />)

    const component = screen.getByRole('searchbox', { name: 'Zoeken' })

    expect(component).toHaveClass('ams-search-field__input')
  })

  it('renders an extra class name', () => {
    render(<SearchFieldInput className="extra" />)

    const component = screen.getByRole('searchbox', { name: 'Zoeken' })

    expect(component).toHaveClass('ams-search-field__input extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLInputElement>()

    render(<SearchFieldInput ref={ref} />)

    const component = screen.getByRole('searchbox', { name: 'Zoeken' })

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<SearchFieldInput aria-hidden="false" data-test="data-test" id="id" />)

    const component = screen.getByRole('searchbox', { name: 'Zoeken' })

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  describe('invalid', () => {
    it('is not invalid by default', () => {
      render(<SearchFieldInput />)

      const component = screen.getByRole('searchbox', { name: 'Zoeken' })

      expect(component).not.toBeInvalid()
    })

    it('is invalid when invalid', () => {
      render(<SearchFieldInput invalid />)

      const component = screen.getByRole('searchbox', { name: 'Zoeken' })

      expect(component).toHaveAttribute('aria-invalid')
      expect(component).toBeInvalid()
    })

    it('omits aria-invalid when invalid is false', () => {
      render(<SearchFieldInput invalid={false} />)

      const component = screen.getByRole('searchbox', { name: 'Zoeken' })

      expect(component).not.toHaveAttribute('aria-invalid')
    })
  })

  it('renders a custom label', () => {
    render(<SearchFieldInput label="Test label" />)

    const component = screen.getByRole('searchbox', { name: 'Test label' })

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the label as visually hidden text', () => {
    render(<SearchFieldInput label="Test label" />)

    const component = screen.getByText('Test label')

    expect(component).toHaveClass('ams-visually-hidden')
  })

  it('renders a default label', () => {
    render(<SearchFieldInput />)

    const component = screen.getByLabelText('Zoeken')

    expect(component).toBeInTheDocument()
  })

  it('updates its value when controlled', async () => {
    const user = userEvent.setup()

    function ControlledComponent() {
      const [value, setValue] = useState('Hello')

      return <SearchFieldInput onChange={(e) => setValue(e.target.value)} value={value} />
    }

    render(<ControlledComponent />)

    const componentText = screen.getByDisplayValue('Hello')

    expect(componentText).toBeInTheDocument()

    const component = screen.getByRole('searchbox', { name: 'Zoeken' })
    await user.type(component, ', World!')

    const newComponentText = screen.getByDisplayValue('Hello, World!')

    expect(newComponentText).toBeInTheDocument()
  })

  it('sets dir ‘auto’ by default', () => {
    render(<SearchFieldInput />)

    const component = screen.getByRole('searchbox', { name: 'Zoeken' })

    expect(component).toHaveAttribute('dir', 'auto')
  })

  it('sets a custom dir', () => {
    render(<SearchFieldInput dir="ltr" />)

    const component = screen.getByRole('searchbox', { name: 'Zoeken' })

    expect(component).toHaveAttribute('dir', 'ltr')
  })
})
