/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { FieldSet } from './FieldSet'

describe('FieldSet', () => {
  it('renders', () => {
    render(<FieldSet legend="Test" />)

    const component = screen.getByRole('group', { name: 'Test' })

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<FieldSet legend="Test" />)

    const component = screen.getByRole('group', { name: 'Test' })

    expect(component).toHaveClass('ams-field-set')
  })

  it('renders an extra class name', () => {
    render(<FieldSet className="extra" legend="Test" />)

    const component = screen.getByRole('group', { name: 'Test' })

    expect(component).toHaveClass('ams-field-set extra')
  })

  it('renders the design system class name on the legend', () => {
    const { container } = render(<FieldSet legend="Test" />)

    const component = container.querySelector('legend')

    expect(component).toHaveClass('ams-field-set__legend')
  })

  it('renders the class name when invalid', () => {
    const { container } = render(<FieldSet invalid legend="Test" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-field-set--invalid')
  })

  it('disables itself and its controls when disabled', () => {
    render(
      <FieldSet disabled legend="Test">
        <input type="text" />
      </FieldSet>,
    )

    const component = screen.getByRole('group', { name: 'Test' })

    expect(component).toHaveAttribute('disabled')
    expect(screen.getByRole('textbox')).toBeDisabled()
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLFieldSetElement>()

    render(<FieldSet legend="Test" ref={ref} />)

    const component = screen.getByRole('group', { name: 'Test' })

    expect(ref.current).toBe(component)
  })

  it('renders hint after the legend', () => {
    render(<FieldSet hint="hint text" legend="Legend" />)

    const component = screen.getByRole('group', { name: 'Legend (hint text)' })

    expect(component).toBeInTheDocument()
  })

  it('renders a default hint after the legend', () => {
    render(<FieldSet legend="Legend" optional />)

    const component = screen.getByRole('group', { name: 'Legend (niet verplicht)' })

    expect(component).toBeInTheDocument()
  })

  it('renders hint after the legend when optional', () => {
    render(<FieldSet hint="not required" legend="Legend" optional />)

    const component = screen.getByRole('group', { name: 'Legend (not required)' })

    expect(component).toBeInTheDocument()
  })

  it('renders hint after the legend when optional is false', () => {
    render(<FieldSet hint="required" legend="Legend" optional={false} />)

    const component = screen.getByRole('group', { name: 'Legend (required)' })

    expect(component).toBeInTheDocument()
  })

  it('renders a heading in the legend when legendIsPageHeading', () => {
    render(<FieldSet legend="Legend" legendIsPageHeading />)

    const heading = screen.getByRole('heading', {
      name: 'Legend',
    })

    expect(heading).toBeInTheDocument()
  })

  it('renders the class names when inFieldSet', () => {
    const { container } = render(<FieldSet inFieldSet legend="Test" optional />)

    const legend = container.querySelector('legend')
    const hint = legend?.querySelector('.ams-hint')

    expect(legend).toHaveClass('ams-field-set__legend--in-fieldset')
    expect(hint).toHaveClass('ams-hint--in-fieldset')
  })

  it('passes additional props', () => {
    render(<FieldSet aria-hidden="false" data-test="data-test" id="id" legend="Test" />)

    const component = screen.getByRole('group', { name: 'Test' })

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })
})
