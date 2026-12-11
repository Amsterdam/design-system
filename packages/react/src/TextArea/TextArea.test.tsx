/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, useState } from 'react'
import { describe, expect, it } from 'vitest'

import { TextArea } from './TextArea'

describe('TextArea', () => {
  it('renders', () => {
    render(<TextArea />)

    const component = screen.getByRole('textbox')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<TextArea />)

    const component = screen.getByRole('textbox')

    expect(component).toHaveClass('ams-text-area')
  })

  it('renders an extra class name', () => {
    render(<TextArea className="extra" />)

    const component = screen.getByRole('textbox')

    expect(component).toHaveClass('ams-text-area extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLTextAreaElement>()

    render(<TextArea ref={ref} />)

    const component = screen.getByRole('textbox')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<TextArea aria-hidden={false} data-test="data-test" id="id" />)

    const component = screen.getByRole('textbox')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders the class name for resize ‘none’', () => {
    render(<TextArea resize="none" />)

    const component = screen.getByRole('textbox')

    expect(component).toHaveClass('ams-text-area ams-text-area--resize-none')
  })

  it('renders the class name for resize ‘horizontal’', () => {
    render(<TextArea resize="horizontal" />)

    const component = screen.getByRole('textbox')

    expect(component).toHaveClass('ams-text-area ams-text-area--resize-horizontal')
  })

  it('renders the class name for resize ‘vertical’', () => {
    render(<TextArea resize="vertical" />)

    const component = screen.getByRole('textbox')

    expect(component).toHaveClass('ams-text-area ams-text-area--resize-vertical')
  })

  it('renders the class name when cols is set', () => {
    render(<TextArea cols={10} />)

    const component = screen.getByRole('textbox')

    expect(component).toHaveClass('ams-text-area ams-text-area--cols')
  })

  describe('invalid', () => {
    it('is not invalid by default', () => {
      render(<TextArea />)

      const component = screen.getByRole('textbox')

      expect(component).not.toBeInvalid()
    })

    it('is invalid when invalid', () => {
      render(<TextArea invalid />)

      const component = screen.getByRole('textbox')

      expect(component).toHaveAttribute('aria-invalid')

      expect(component).toBeInvalid()
    })

    it('omits aria-invalid when invalid is false', () => {
      render(<TextArea invalid={false} />)

      const component = screen.getByRole('textbox')

      expect(component).not.toHaveAttribute('aria-invalid')
    })
  })

  it('updates its value when controlled', async () => {
    const user = userEvent.setup()

    function ControlledComponent() {
      const [value, setValue] = useState('Hello')

      return <TextArea onChange={(e) => setValue(e.target.value)} value={value} />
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

    render(<TextArea defaultValue="Hello" disabled />)

    const component = screen.getByRole('textbox')
    await user.type(component, ', World!')

    expect(component).toHaveValue('Hello')
  })

  it('sets dir ‘auto’ by default', () => {
    render(<TextArea />)

    const component = screen.getByRole('textbox')

    expect(component).toHaveAttribute('dir', 'auto')
  })

  it('sets a custom dir', () => {
    render(<TextArea dir="ltr" />)

    const component = screen.getByRole('textbox')

    expect(component).toHaveAttribute('dir', 'ltr')
  })
})
