/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { ProgressBar } from './ProgressBar'

const defaultProps = {
  max: 10,
  value: 4,
}

describe('ProgressBar', () => {
  it('renders', () => {
    const { container } = render(<ProgressBar {...defaultProps} />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<ProgressBar {...defaultProps} />)

    const component = container.querySelector(':only-child')
    const progress = screen.getByRole('progressbar')

    expect(component).toHaveClass('ams-progress-bar')
    expect(progress).toHaveClass('ams-progress-bar__progress')
  })

  it('renders an extra class name', () => {
    const { container } = render(<ProgressBar {...defaultProps} className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-progress-bar extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLProgressElement>()

    render(<ProgressBar {...defaultProps} ref={ref} />)

    expect(ref.current).toBe(screen.getByRole('progressbar'))
  })

  it('passes additional props', () => {
    const { container } = render(<ProgressBar {...defaultProps} data-test="data-test" id="id" />)

    const root = container.querySelector(':only-child')
    const progress = screen.getByRole('progressbar')

    expect(progress).toHaveAttribute('id', 'id')
    expect(progress).toHaveAttribute('data-test', 'data-test')
    expect(root).not.toHaveAttribute('id')
    expect(root).not.toHaveAttribute('data-test')
  })

  it('renders hidden and style on the root element', () => {
    const { container } = render(<ProgressBar {...defaultProps} hidden style={{ display: 'none' }} />)

    const root = container.querySelector(':only-child')
    const progress = container.querySelector('progress')

    expect(root).toHaveAttribute('hidden')
    expect(root).toHaveStyle({ display: 'none' })
    expect(progress).not.toHaveAttribute('hidden')
    expect(progress).not.toHaveAttribute('style')
  })

  it('renders a native progress element carrying the value and max', () => {
    render(<ProgressBar {...defaultProps} />)

    const progress = screen.getByRole('progressbar') as HTMLProgressElement

    expect(progress.value).toBe(defaultProps.value)
    expect(progress.max).toBe(defaultProps.max)
  })

  it('names the native progress element ‘Voortgang’ by default', () => {
    render(<ProgressBar {...defaultProps} />)

    expect(screen.getByRole('progressbar')).toHaveAccessibleName('Voortgang')
  })

  it('names the native progress element with the accessible name', () => {
    render(<ProgressBar {...defaultProps} accessibleName="12 van de 30 meldingen afgehandeld" />)

    expect(screen.getByRole('progressbar')).toHaveAccessibleName('12 van de 30 meldingen afgehandeld')
  })

  it('names each of several progress elements with its own accessible name', () => {
    render(
      <>
        <ProgressBar {...defaultProps} accessibleName="12 van de 30 meldingen afgehandeld" />
        <ProgressBar {...defaultProps} accessibleName="7 van de 9 documenten ontvangen" />
      </>,
    )

    expect(screen.getByRole('progressbar', { name: '12 van de 30 meldingen afgehandeld' })).toBeInTheDocument()
    expect(screen.getByRole('progressbar', { name: '7 van de 9 documenten ontvangen' })).toBeInTheDocument()
  })

  it('names the native progress element after the element that aria-labelledby refers to', () => {
    render(
      <>
        <p id="text">12 van de 30 meldingen afgehandeld</p>
        <ProgressBar {...defaultProps} aria-labelledby="text" />
      </>,
    )

    expect(screen.getByRole('progressbar')).toHaveAccessibleName('12 van de 30 meldingen afgehandeld')
  })

  it('prefers the accessible name over aria-labelledby', () => {
    render(
      <>
        <p id="text">12 van de 30 meldingen afgehandeld</p>
        <ProgressBar {...defaultProps} accessibleName="Voortgang van de meldingen" aria-labelledby="text" />
      </>,
    )

    expect(screen.getByRole('progressbar')).toHaveAccessibleName('Voortgang van de meldingen')
  })

  it('describes the native progress element with the element that aria-describedby refers to', () => {
    render(
      <>
        <p id="description">Bijgewerkt om 14.00 uur</p>
        <ProgressBar {...defaultProps} aria-describedby="description" />
      </>,
    )

    expect(screen.getByRole('progressbar')).toHaveAccessibleDescription('Bijgewerkt om 14.00 uur')
  })

  it('renders the accessible name as visually hidden text', () => {
    render(<ProgressBar {...defaultProps} accessibleName="12 van de 30 meldingen afgehandeld" />)

    expect(screen.getByText('12 van de 30 meldingen afgehandeld')).toHaveClass('ams-visually-hidden')
  })

  it('does not render the visually hidden text when aria-labelledby is set', () => {
    render(
      <>
        <p id="text">12 van de 30 meldingen afgehandeld</p>
        <ProgressBar {...defaultProps} aria-labelledby="text" />
      </>,
    )

    expect(screen.queryByText('Voortgang')).not.toBeInTheDocument()
  })
})
