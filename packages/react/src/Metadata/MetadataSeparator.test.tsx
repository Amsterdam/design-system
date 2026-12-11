/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { MetadataSeparator } from './MetadataSeparator'

describe('Metadata.Separator', () => {
  it('renders', () => {
    const { container } = render(<MetadataSeparator />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<MetadataSeparator />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-metadata__separator')
  })

  it('renders an extra class name', () => {
    const { container } = render(<MetadataSeparator className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-metadata__separator extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLSpanElement>()

    const { container } = render(<MetadataSeparator ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<MetadataSeparator aria-hidden="false" data-test="data-test" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders an en dash between two spaces', () => {
    const { container } = render(<MetadataSeparator />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveTextContent('–')
    expect(component?.textContent).toBe(' – ')
  })
})
