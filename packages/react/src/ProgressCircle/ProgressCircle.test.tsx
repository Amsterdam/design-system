/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { ProgressCircle } from './ProgressCircle'

const defaultProps = {
  max: 10,
  value: 4,
}

describe('ProgressCircle', () => {
  it('renders', () => {
    const { container } = render(<ProgressCircle {...defaultProps} />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders a design system BEM class name', () => {
    const { container } = render(<ProgressCircle {...defaultProps} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-progress-circle')
  })

  it('renders the class name for contrast colour', () => {
    const { container } = render(<ProgressCircle {...defaultProps} color="contrast" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-progress-circle--contrast')
  })

  it('renders the class name for inverse colour', () => {
    const { container } = render(<ProgressCircle {...defaultProps} color="inverse" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-progress-circle--inverse')
  })

  it('renders the class name for a small size', () => {
    const { container } = render(<ProgressCircle {...defaultProps} size="small" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-progress-circle--small')
  })

  it('renders the class name for a large size', () => {
    const { container } = render(<ProgressCircle {...defaultProps} size="large" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-progress-circle--large')
  })

  it('shows the value inside the circle', () => {
    render(<ProgressCircle {...defaultProps} />)

    expect(screen.getByText('4')).toHaveClass('ams-progress-circle__value')
  })

  it('formats the value in Dutch', () => {
    render(<ProgressCircle max={2000} value={1234.5} />)

    expect(screen.getByText('1.234,5')).toBeInTheDocument()
  })

  it('limits the visible value to the range from 0 to max', () => {
    const { rerender } = render(<ProgressCircle max={10} value={12} />)

    expect(screen.getByText('10')).toBeInTheDocument()

    rerender(<ProgressCircle max={10} value={-2} />)

    expect(screen.getByText('0')).toBeInTheDocument()
  })

  it('hides the visible value and the ring from assistive technologies', () => {
    const { container } = render(<ProgressCircle {...defaultProps} />)

    expect(screen.getByText('4')).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('draws the fill as the part of the ring that the value covers', () => {
    const { container } = render(<ProgressCircle {...defaultProps} />)

    const fill = container.querySelector('.ams-progress-circle__fill')

    expect(fill).toHaveAttribute('pathLength', '10')
    expect(fill).toHaveAttribute('stroke-dasharray', '4 6')
  })

  it('leaves no gap in the ring when the value reaches max', () => {
    const { container } = render(<ProgressCircle max={10} value={10} />)

    const fill = container.querySelector('.ams-progress-circle__fill')

    expect(fill).toHaveAttribute('stroke-dasharray', '10 0')
  })

  it('renders an extra class name', () => {
    const { container } = render(<ProgressCircle {...defaultProps} className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-progress-circle extra')
  })

  it('supports ForwardRef in React', () => {
    const ref = createRef<HTMLDivElement>()

    const { container } = render(<ProgressCircle {...defaultProps} ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('spreads additional props onto the root element', () => {
    const { container } = render(<ProgressCircle {...defaultProps} data-test="data-test" id="id" />)

    const root = container.querySelector(':only-child')

    expect(root).toHaveAttribute('id', 'id')
    expect(root).toHaveAttribute('data-test', 'data-test')
  })

  it('renders a design system BEM class name on the native progress element', () => {
    render(<ProgressCircle {...defaultProps} />)

    expect(screen.getByRole('progressbar')).toHaveClass('ams-progress-circle__progress')
  })

  it('renders a native progress element carrying the value and max', () => {
    render(<ProgressCircle {...defaultProps} />)

    const progress = screen.getByRole('progressbar') as HTMLProgressElement

    expect(progress.value).toBe(defaultProps.value)
    expect(progress.max).toBe(defaultProps.max)
  })

  it('names the native progress element after the element that `aria-labelledby` refers to', () => {
    render(
      <>
        <p id="text">12 van de 30 meldingen afgehandeld</p>
        <ProgressCircle {...defaultProps} aria-labelledby="text" />
      </>,
    )

    expect(screen.getByRole('progressbar')).toHaveAccessibleName('12 van de 30 meldingen afgehandeld')
  })

  it('names the native progress element ‘Voortgang’ by default', () => {
    render(<ProgressCircle {...defaultProps} />)

    expect(screen.getByRole('progressbar')).toHaveAccessibleName('Voortgang')
  })

  it('names the native progress element with the accessible name', () => {
    render(<ProgressCircle {...defaultProps} accessibleName="12 van de 30 meldingen afgehandeld" />)

    expect(screen.getByRole('progressbar')).toHaveAccessibleName('12 van de 30 meldingen afgehandeld')
  })

  it('names each of several progress elements with its own accessible name', () => {
    render(
      <>
        <ProgressCircle {...defaultProps} accessibleName="12 van de 30 meldingen afgehandeld" />
        <ProgressCircle {...defaultProps} accessibleName="7 van de 9 documenten ontvangen" />
      </>,
    )

    expect(screen.getByRole('progressbar', { name: '12 van de 30 meldingen afgehandeld' })).toBeInTheDocument()
    expect(screen.getByRole('progressbar', { name: '7 van de 9 documenten ontvangen' })).toBeInTheDocument()
  })

  it('does not render `aria-labelledby` on the root element', () => {
    const { container } = render(<ProgressCircle {...defaultProps} aria-labelledby="text" />)

    const component = container.querySelector(':only-child')

    expect(component).not.toHaveAttribute('aria-labelledby')
  })
})
