/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { Spinner } from './Spinner'

describe('Spinner', () => {
  it('renders', () => {
    const { container } = render(<Spinner />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<Spinner />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-spinner')
  })

  it('renders an extra class name', () => {
    const { container } = render(<Spinner className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-spinner extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLSpanElement>()

    const { container } = render(<Spinner ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<Spinner data-test="data-test" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('is hidden from assistive technologies', () => {
    const { container } = render(<Spinner />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'true')
  })

  it('renders no color class name by default', () => {
    const { container } = render(<Spinner />)

    const component = container.querySelector(':only-child')

    expect(component).not.toHaveClass('ams-spinner--contrast')
    expect(component).not.toHaveClass('ams-spinner--inverse')
  })

  it('renders no square class name by default', () => {
    const { container } = render(<Spinner />)

    const component = container.querySelector(':only-child')

    expect(component).not.toHaveClass('ams-spinner--square')
  })

  it('renders the class name for color ‘contrast’', () => {
    const { container } = render(<Spinner color="contrast" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-spinner--contrast')
  })

  it('renders the class name for color ‘inverse’', () => {
    const { container } = render(<Spinner color="inverse" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-spinner--inverse')
  })

  it('renders the class name when square', () => {
    const { container } = render(<Spinner square />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-spinner--square')
  })
})
