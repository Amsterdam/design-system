/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, useState } from 'react'
import { describe, expect, it } from 'vitest'

import { TextInput, textInputTypes } from './TextInput'

describe('TextInput', () => {
  it('renders', () => {
    render(<TextInput />)

    const component = screen.getByRole('textbox')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<TextInput />)

    const component = screen.getByRole('textbox')

    expect(component).toHaveClass('ams-text-input')
  })

  it('renders an extra class name', () => {
    render(<TextInput className="extra" />)

    const component = screen.getByRole('textbox')

    expect(component).toHaveClass('ams-text-input extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLInputElement>()

    render(<TextInput ref={ref} />)

    const component = screen.getByRole('textbox')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<TextInput aria-hidden="false" data-test="data-test" id="id" />)

    const component = screen.getByRole('textbox')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  describe('invalid', () => {
    it('is not invalid by default', () => {
      render(<TextInput />)

      const component = screen.getByRole('textbox')

      expect(component).not.toBeInvalid()
    })

    it('is invalid when invalid', () => {
      render(<TextInput invalid />)

      const component = screen.getByRole('textbox')

      expect(component).toHaveAttribute('aria-invalid')

      expect(component).toBeInvalid()
    })

    it('omits aria-invalid when invalid is false', () => {
      render(<TextInput invalid={false} />)

      const component = screen.getByRole('textbox')

      expect(component).not.toHaveAttribute('aria-invalid')
    })
  })

  it('updates its value when controlled', async () => {
    const user = userEvent.setup()

    function ControlledComponent() {
      const [value, setValue] = useState('Hello')

      return <TextInput onChange={(e) => setValue(e.target.value)} value={value} />
    }

    render(<ControlledComponent />)

    const componentText = screen.getByDisplayValue('Hello')

    expect(componentText).toBeInTheDocument()

    const component = screen.getByRole('textbox')
    await user.type(component, ', World!')

    const newComponentText = screen.getByDisplayValue('Hello, World!')

    expect(newComponentText).toBeInTheDocument()
  })

  it('does not change its value when disabled', async () => {
    const user = userEvent.setup()

    render(<TextInput defaultValue="Hello" disabled />)

    const component = screen.getByRole('textbox')
    await user.type(component, ', World!')

    expect(component).toHaveValue('Hello')
  })

  it('sets dir ‘auto’ by default', () => {
    render(<TextInput />)

    const component = screen.getByRole('textbox')

    expect(component).toHaveAttribute('dir', 'auto')
  })

  it('sets a custom dir', () => {
    render(<TextInput dir="ltr" />)

    const component = screen.getByRole('textbox')

    expect(component).toHaveAttribute('dir', 'ltr')
  })

  describe('type', () => {
    textInputTypes.map((type) =>
      it(`sets type ‘${type}’`, () => {
        render(<TextInput type={type} />)

        const component = screen.getByRole('textbox')

        expect(component).toHaveAttribute('type', type)
      }),
    )
  })
})
