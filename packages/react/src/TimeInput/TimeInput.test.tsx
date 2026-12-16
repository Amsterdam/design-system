/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { TimeInput } from './TimeInput'

describe('TimeInput', () => {
  it('renders', () => {
    const { container } = render(<TimeInput />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<TimeInput />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-time-input')
  })

  it('renders an extra class name', () => {
    const { container } = render(<TimeInput className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-time-input extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLInputElement>()

    const { container } = render(<TimeInput ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<TimeInput aria-hidden="false" data-test="data-test" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  describe('invalid', () => {
    it('is not invalid by default', () => {
      const { container } = render(<TimeInput />)

      const component = container.querySelector(':only-child')

      expect(component).not.toBeInvalid()
    })

    it('is invalid when invalid', () => {
      const { container } = render(<TimeInput invalid />)

      const component = container.querySelector(':only-child')

      expect(component).toHaveAttribute('aria-invalid')
      expect(component).toBeInvalid()
    })

    it('omits aria-invalid when invalid is false', () => {
      const { container } = render(<TimeInput invalid={false} />)

      const component = container.querySelector(':only-child')

      expect(component).not.toHaveAttribute('aria-invalid')
    })
  })

  describe('type', () => {
    it('sets type ‘time’', () => {
      const { container } = render(<TimeInput />)

      const component = container.querySelector(':only-child')

      expect(component).toHaveAttribute('type', 'time')
    })
  })
})
