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

  it('renders a design system BEM class name', () => {
    const { container } = render(<ProgressBar {...defaultProps} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-progress-bar')
  })

  it('renders the class name for contrast colour', () => {
    const { container } = render(<ProgressBar {...defaultProps} color="contrast" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-progress-bar--contrast')
  })

  it('renders the class name for inverse colour', () => {
    const { container } = render(<ProgressBar {...defaultProps} color="inverse" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-progress-bar--inverse')
  })

  it('renders an extra class name', () => {
    const { container } = render(<ProgressBar {...defaultProps} className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-progress-bar extra')
  })

  it('supports ForwardRef in React', () => {
    const ref = createRef<HTMLDivElement>()

    const { container } = render(<ProgressBar {...defaultProps} ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('spreads additional props onto the root element', () => {
    const { container } = render(<ProgressBar {...defaultProps} data-test="data-test" id="id" />)

    const root = container.querySelector(':only-child')

    expect(root).toHaveAttribute('id', 'id')
    expect(root).toHaveAttribute('data-test', 'data-test')
  })

  it('renders a native progress element carrying the value and max', () => {
    render(<ProgressBar {...defaultProps} />)

    const progress = screen.getByRole('progressbar') as HTMLProgressElement

    expect(progress.value).toBe(defaultProps.value)
    expect(progress.max).toBe(defaultProps.max)
  })

  it('names the native progress element after the element that `aria-labelledby` refers to', () => {
    render(
      <>
        <p id="text">12 van de 30 meldingen afgehandeld</p>
        <ProgressBar {...defaultProps} aria-labelledby="text" />
      </>,
    )

    expect(screen.getByRole('progressbar')).toHaveAccessibleName('12 van de 30 meldingen afgehandeld')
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

  it('does not render `aria-labelledby` on the root element', () => {
    const { container } = render(<ProgressBar {...defaultProps} aria-labelledby="text" />)

    const component = container.querySelector(':only-child')

    expect(component).not.toHaveAttribute('aria-labelledby')
  })

  it('hides the visual fill from assistive technology', () => {
    const { container } = render(<ProgressBar {...defaultProps} />)

    const fill = container.querySelector('.ams-progress-bar__fill')

    expect(fill).toHaveAttribute('aria-hidden', 'true')
  })

  it('scales the visual fill to match value and max', () => {
    const { container } = render(<ProgressBar max={4} value={1} />)

    const fill = container.querySelector('.ams-progress-bar__fill')

    expect(fill).toHaveStyle({ transform: 'scaleX(0.25)' })
  })

  it('scales the visual fill to empty when value is 0', () => {
    const { container } = render(<ProgressBar max={4} value={0} />)

    const fill = container.querySelector('.ams-progress-bar__fill')

    expect(fill).toHaveStyle({ transform: 'scaleX(0)' })
  })

  it('scales the visual fill to full width when value equals max', () => {
    const { container } = render(<ProgressBar max={4} value={4} />)

    const fill = container.querySelector('.ams-progress-bar__fill')

    expect(fill).toHaveStyle({ transform: 'scaleX(1)' })
  })

  it('scales the visual fill to full width when value exceeds max', () => {
    const { container } = render(<ProgressBar max={4} value={5} />)

    const fill = container.querySelector('.ams-progress-bar__fill')

    expect(fill).toHaveStyle({ transform: 'scaleX(1)' })
  })

  it('scales the visual fill to empty when value is negative', () => {
    const { container } = render(<ProgressBar max={4} value={-1} />)

    const fill = container.querySelector('.ams-progress-bar__fill')

    expect(fill).toHaveStyle({ transform: 'scaleX(0)' })
  })

  it('scales the visual fill against a maximum of 1 when max is 0 or less, as the progress element does', () => {
    const { container } = render(<ProgressBar max={0} value={0.5} />)

    const fill = container.querySelector('.ams-progress-bar__fill')
    const progress = screen.getByRole('progressbar') as HTMLProgressElement

    expect(fill).toHaveStyle({ transform: 'scaleX(0.5)' })
    expect(progress.position).toBe(0.5)
  })
})
