/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, useState } from 'react'
import { describe, expect, it } from 'vitest'

import { Label } from '../Label/Label'
import { PasswordInput } from './PasswordInput'

describe('PasswordInput', () => {
  it('renders', () => {
    const { container } = render(<PasswordInput />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<PasswordInput />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-password-input')
  })

  it('renders an extra class name', () => {
    const { container } = render(<PasswordInput className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-password-input extra')
  })

  it('sets autocorrect ‘off’ and spellcheck ‘false’', () => {
    const { container } = render(<PasswordInput />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('autocorrect', 'off')
    expect(component).toHaveAttribute('spellcheck', 'false')
  })

  it('updates its value when controlled', async () => {
    function ControlledComponent() {
      const [value, setValue] = useState('Hello')

      return <PasswordInput onChange={(e) => setValue(e.target.value)} value={value} />
    }

    const { container } = render(<ControlledComponent />)

    const componentText = screen.getByDisplayValue('Hello')

    expect(componentText).toBeInTheDocument()

    const component = container.querySelector(':only-child')
    if (component) {
      await userEvent.type(component, ', World!')
    }

    const newComponentText = screen.getByDisplayValue('Hello, World!')

    expect(newComponentText).toBeInTheDocument()
  })

  it('does not change its value when disabled', async () => {
    const { container } = render(<PasswordInput defaultValue="Hello" disabled />)

    const component = container.querySelector(':only-child')
    if (component) {
      await userEvent.type(component, ', World!')
    }

    expect(component).toHaveValue('Hello')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLInputElement>()

    const { container } = render(<PasswordInput ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  describe('invalid', () => {
    it('is not invalid by default', () => {
      const { container } = render(<PasswordInput />)

      const component = container.querySelector(':only-child')

      expect(component).not.toBeInvalid()
    })

    it('is invalid when invalid', () => {
      const { container } = render(<PasswordInput invalid />)

      const component = container.querySelector(':only-child')

      expect(component).toHaveAttribute('aria-invalid')
      expect(component).toBeInvalid()
    })

    it('omits aria-invalid when invalid is false', () => {
      const { container } = render(<PasswordInput invalid={false} />)

      const component = container.querySelector(':only-child')

      expect(component).not.toHaveAttribute('aria-invalid')
    })
  })

  describe('type', () => {
    it('sets type ‘password’', () => {
      render(
        <>
          <Label htmlFor="password-field">Password</Label>
          <PasswordInput id="password-field" />
        </>,
      )

      const component = screen.getByLabelText(/password/i)

      expect(component).toHaveAttribute('type', 'password')
    })
  })
})
