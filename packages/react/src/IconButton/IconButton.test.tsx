/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { StarIcon } from '@amsterdam/design-system-react-icons'
import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { IconButton } from './IconButton'

describe('IconButton', () => {
  it('renders', () => {
    render(<IconButton label="Test" />)

    const component = screen.getByRole('button')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<IconButton label="Test" />)

    const component = screen.getByRole('button')

    expect(component).toHaveClass('ams-icon-button')
  })

  it('renders an extra class name', () => {
    render(<IconButton className="extra" label="Test" />)

    const component = screen.getByRole('button')

    expect(component).toHaveClass('ams-icon-button extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLButtonElement>()

    render(<IconButton label="Test" ref={ref} />)

    const component = screen.getByRole('button')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<IconButton aria-hidden="false" data-test="data-test" id="id" label="Test" />)

    const component = screen.getByRole('button')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders label as its accessible name', () => {
    render(<IconButton className="extra" label="Test" />)

    const component = screen.getByRole('button', { name: 'Test' })

    expect(component).toBeInTheDocument()
  })

  it('renders no color class name by default', () => {
    render(<IconButton label="Test" />)

    const component = screen.getByRole('button')

    expect(component).toHaveAttribute('class', 'ams-icon-button')
  })

  it('renders the class name for color ‘contrast’', () => {
    render(<IconButton color="contrast" label="Test" />)

    const component = screen.getByRole('button')

    expect(component).toHaveClass('ams-icon-button--contrast')
  })

  it('renders the class name for color ‘inverse’', () => {
    render(<IconButton color="inverse" label="Test" />)

    const component = screen.getByRole('button')

    expect(component).toHaveClass('ams-icon-button--inverse')
  })

  it('renders the icon class name for size ‘large’', () => {
    render(<IconButton label="Test" size="large" />)

    const component = screen.getByRole('button')
    const icon = component.querySelector('.ams-icon')

    expect(icon).toHaveClass('ams-icon--large')
  })

  it('renders label as visually hidden text', () => {
    render(<IconButton label="Test" />)

    const text = screen.getByText('Test')

    expect(text).toHaveClass('ams-visually-hidden')
  })

  it('renders an icon', () => {
    render(<IconButton label="Test" />)

    const component = screen.getByRole('button')
    const icon = component.querySelector('.ams-icon > svg')

    expect(icon).toBeInTheDocument()
  })

  it('renders a custom icon', () => {
    render(<IconButton label="Test" svg={<StarIcon className="test-class" />} />)

    const component = screen.getByRole('button')
    const icon = component.querySelector('.test-class')

    expect(icon).toBeInTheDocument()
  })

  it('sets a custom type', () => {
    render(<IconButton label="Test" type="submit" />)

    const component = screen.getByRole('button')

    expect(component).toHaveAttribute('type', 'submit')
  })

  it('sets type ‘button’ by default', () => {
    render(<IconButton label="Test" />)

    const component = screen.getByRole('button')

    expect(component).toHaveAttribute('type', 'button')
  })
})
