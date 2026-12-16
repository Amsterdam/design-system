/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { CharacterCount } from './CharacterCount'

describe('CharacterCount', () => {
  let warn: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
  })

  afterEach(() => {
    warn.mockRestore()
  })

  it('renders', () => {
    render(<CharacterCount length={10} maxLength={100} />)

    const component = screen.getByRole('status')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<CharacterCount length={10} maxLength={100} />)

    const component = screen.getByRole('status')

    expect(component).toHaveClass('ams-character-count')
  })

  it('renders an extra class name', () => {
    render(<CharacterCount className="extra" length={10} maxLength={100} />)

    const component = screen.getByRole('status')

    expect(component).toHaveClass('ams-character-count extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()

    render(<CharacterCount length={10} maxLength={100} ref={ref} />)

    const component = screen.getByRole('status')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<CharacterCount aria-hidden="false" data-test="data-test" id="id" length={10} maxLength={100} />)

    const component = screen.getByRole('status')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders the error class name when length exceeds maxLength', () => {
    render(<CharacterCount length={101} maxLength={100} />)

    const component = screen.getByRole('status')

    expect(component).toHaveClass('ams-character-count--error')
  })

  it('renders a custom text from formatText', () => {
    render(
      <CharacterCount
        formatText={(length, maxLength) => `${length} of ${maxLength} characters`}
        length={7}
        maxLength={10}
      />,
    )

    const component = screen.getByRole('status')

    expect(component).toHaveTextContent('7 of 10 characters')
  })

  it('renders the Dutch count text by default', () => {
    render(<CharacterCount length={7} maxLength={10} />)

    const component = screen.getByRole('status')

    expect(component).toHaveTextContent('7 van 10 tekens')
  })

  it('warns that Character Count is deprecated', () => {
    render(<CharacterCount length={10} maxLength={100} />)

    expect(warn).toHaveBeenCalledTimes(1)
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('@deprecated'))
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('Compose a `FormFieldStatus.CharacterCount` inside a `FormFieldStatus` instead.'),
    )
  })

  it('warns only once across rerenders', () => {
    const { rerender } = render(<CharacterCount length={10} maxLength={100} />)

    warn.mockClear()
    rerender(<CharacterCount length={11} maxLength={100} />)

    expect(warn).not.toHaveBeenCalled()
  })
})
