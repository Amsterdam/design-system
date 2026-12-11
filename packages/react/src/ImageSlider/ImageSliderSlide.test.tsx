/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ImageSliderSlide } from './ImageSliderSlide'

const defaultCaption = 'A bridge over a calm river.'
const defaultProps = {
  alt: '',
  currentSlideId: 0,
  index: 0,
  src: 'https://picsum.photos/id/122/320/180',
}

describe('ImageSliderSlide', () => {
  it('renders', () => {
    render(<ImageSliderSlide {...defaultProps} />)

    const image = screen.getByRole('presentation')

    expect(image).toBeInTheDocument()
    expect(image).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<ImageSliderSlide {...defaultProps} />)

    const image = screen.getByRole('presentation')

    expect(image).toHaveClass('ams-image-slider__slide')
  })

  it('renders an extra class name', () => {
    render(<ImageSliderSlide {...defaultProps} className="extra" />)

    const image = screen.getByRole('presentation')

    expect(image).toHaveClass('ams-image-slider__slide extra')
  })

  it('renders an extra class name on the figure when caption', () => {
    render(<ImageSliderSlide {...defaultProps} caption={defaultCaption} className="extra" />)

    const figure = screen.getByRole('figure')

    expect(figure).toHaveClass('ams-image-slider__slide extra')
  })

  it('passes additional props', () => {
    render(<ImageSliderSlide data-test="data-test" id="id" {...defaultProps} />)

    const image = screen.getByRole('presentation')

    expect(image).toHaveAttribute('id', 'id')
    expect(image).toHaveAttribute('data-test', 'data-test')
  })

  it('renders the class name for aspectRatio ‘3:4’', () => {
    render(<ImageSliderSlide {...defaultProps} aspectRatio="3:4" />)

    const image = screen.getByRole('presentation')

    expect(image).toHaveClass('ams-aspect-ratio-3-4')
  })

  it('renders no aspectRatio class name by default', () => {
    render(<ImageSliderSlide {...defaultProps} />)

    const image = screen.getByRole('presentation')

    expect(image).toHaveAttribute('class', 'ams-image ams-image-slider__slide')
  })

  it('renders the figure class name when caption', () => {
    render(<ImageSliderSlide {...defaultProps} caption={defaultCaption} />)

    const figure = screen.getByRole('figure')

    expect(figure).toHaveClass('ams-image-slider__figure')
  })

  it('renders a figure element with caption', () => {
    render(<ImageSliderSlide {...defaultProps} caption={defaultCaption} />)

    const figure = screen.getByRole('figure')

    expect(figure).toBeInTheDocument()
    expect(figure).toHaveTextContent(defaultCaption)
  })

  it('does not render a figure element without caption', () => {
    render(<ImageSliderSlide {...defaultProps} />)

    const figure = screen.queryByRole('figure')

    expect(figure).not.toBeInTheDocument()
  })

  it('hides a captioned slide from assistive technologies when it is not current', () => {
    const { container } = render(<ImageSliderSlide caption={defaultCaption} {...defaultProps} index={1} />)

    const figure = container.querySelector('figure')

    expect(figure).toHaveAttribute('aria-hidden', 'true')
  })

  it('keeps a captioned current slide visible to assistive technologies', () => {
    render(<ImageSliderSlide caption={defaultCaption} {...defaultProps} />)

    const figure = screen.getByRole('figure')

    expect(figure).not.toHaveAttribute('aria-hidden')
  })

  it('hides a slide without caption from assistive technologies unless current', () => {
    const { container } = render(<ImageSliderSlide {...defaultProps} index={1} />)

    const image = container.querySelector('img')

    expect(image).toHaveAttribute('aria-hidden', 'true')
  })

  it('keeps a current slide without caption visible to assistive technologies', () => {
    render(<ImageSliderSlide {...defaultProps} />)

    const image = screen.getByRole('presentation')

    expect(image).not.toHaveAttribute('aria-hidden')
  })
})
