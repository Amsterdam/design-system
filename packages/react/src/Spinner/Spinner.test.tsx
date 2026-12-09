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

  it('renders a design system BEM class name', () => {
    const { container } = render(<Spinner />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-spinner')
  })

  it('renders the class name for contrast colour', () => {
    const { container } = render(<Spinner color="contrast" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-spinner--contrast')
  })

  it('renders the class name for inverse colour', () => {
    const { container } = render(<Spinner color="inverse" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-spinner--inverse')
  })

  it('renders the class name for a square container', () => {
    const { container } = render(<Spinner square />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-spinner--square')
  })

  it('renders an extra class name', () => {
    const { container } = render(<Spinner className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-spinner extra')
  })

  it('supports ForwardRef in React', () => {
    const ref = createRef<HTMLSpanElement>()

    const { container } = render(<Spinner ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('is hidden from assistive technologies', () => {
    const { container } = render(<Spinner />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'true')
  })
})
