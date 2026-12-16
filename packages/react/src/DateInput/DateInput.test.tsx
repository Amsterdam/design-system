/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { DateInput, dateInputTypes } from './DateInput'

describe('DateInput', () => {
  it('renders', () => {
    const { container } = render(<DateInput />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<DateInput />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-date-input')
  })

  it('renders an extra class name', () => {
    const { container } = render(<DateInput className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-date-input extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLInputElement>()

    const { container } = render(<DateInput ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<DateInput aria-hidden="false" data-test="data-test" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  describe('invalid', () => {
    it('is not invalid by default', () => {
      const { container } = render(<DateInput />)

      const component = container.querySelector(':only-child')

      expect(component).not.toBeInvalid()
    })

    it('is invalid when invalid', () => {
      const { container } = render(<DateInput invalid />)

      const component = container.querySelector(':only-child')

      expect(component).toHaveAttribute('aria-invalid')
      expect(component).toBeInvalid()
    })

    it('omits aria-invalid when invalid is false', () => {
      const { container } = render(<DateInput invalid={false} />)

      const component = container.querySelector(':only-child')

      expect(component).not.toHaveAttribute('aria-invalid')
    })
  })

  describe('type', () => {
    dateInputTypes.map((type) =>
      it(`sets type ‘${type}’`, () => {
        const { container } = render(<DateInput type={type} />)

        const component = container.querySelector(':only-child')

        expect(component).toHaveAttribute('type', type)
      }),
    )
  })
})
