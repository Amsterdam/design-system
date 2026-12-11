/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { FileInput } from './FileInput'

describe('FileInput', () => {
  it('renders', () => {
    const { container } = render(<FileInput />)

    const component = container.querySelector('input[type="file"]')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<FileInput />)

    const component = container.querySelector('input[type="file"]')

    expect(component).toHaveClass('ams-file-input')
  })

  it('renders an extra class name', () => {
    const { container } = render(<FileInput className="extra" />)

    const component = container.querySelector('input[type="file"]')

    expect(component).toHaveClass('ams-file-input extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLInputElement>()

    const { container } = render(<FileInput ref={ref} />)

    const component = container.querySelector('input[type="file"]')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<FileInput aria-hidden="false" data-test="data-test" id="id" />)

    const component = container.querySelector('input[type="file"]')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('sets type ‘file’', () => {
    const { container } = render(<FileInput />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('type', 'file')
  })
})
