/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { Hint } from './Hint'

describe('Hint', () => {
  it('renders', () => {
    const { container } = render(<Hint hint="hint" />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<Hint optional />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-hint')
  })

  it('renders an extra class name', () => {
    const { container } = render(<Hint className="extra" optional />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-hint extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLElement>()

    const { container } = render(<Hint ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<Hint aria-hidden="false" data-test="data-test" hint="hint text" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders hint', () => {
    const { container } = render(<Hint hint="hint text" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveTextContent('(hint text)')
  })

  it('renders the class name when inFieldSet', () => {
    const { container } = render(<Hint hint="hint text" inFieldSet />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-hint--in-fieldset')
  })

  it('renders a default hint', () => {
    const { container } = render(<Hint optional />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveTextContent('(niet verplicht)')
  })

  it('renders hint when optional', () => {
    const { container } = render(<Hint hint="not required" optional />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveTextContent('(not required)')
  })

  it('renders hint when optional is false', () => {
    const { container } = render(<Hint hint="required" optional={false} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveTextContent('(required)')
  })

  it('renders nothing without hint or optional', () => {
    const { container } = render(<Hint />)

    expect(container).toBeEmptyDOMElement()
  })
})
