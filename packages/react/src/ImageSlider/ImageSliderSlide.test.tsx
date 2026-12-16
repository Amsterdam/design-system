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
  id: 'panel-0',
  index: 0,
  src: 'https://picsum.photos/id/122/320/180',
  tabId: 'tab-0',
}

describe('ImageSliderSlide', () => {
  it('renders', () => {
    render(<ImageSliderSlide {...defaultProps} />)

    const slide = screen.getByRole('tabpanel')

    expect(slide).toBeInTheDocument()
    expect(slide).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<ImageSliderSlide {...defaultProps} />)

    const slide = screen.getByRole('tabpanel')

    expect(slide).toHaveClass('ams-image-slider__slide')
  })

  it('renders an extra class name', () => {
    render(<ImageSliderSlide {...defaultProps} className="extra" />)

    const slide = screen.getByRole('tabpanel')

    expect(slide).toHaveClass('ams-image-slider__slide extra')
  })

  it('passes additional props to the image', () => {
    render(<ImageSliderSlide {...defaultProps} data-test="data-test" loading="lazy" />)

    const image = screen.getByRole('presentation')

    expect(image).toHaveAttribute('data-test', 'data-test')
    expect(image).toHaveAttribute('loading', 'lazy')
  })

  it('passes additional props to the image when caption', () => {
    render(<ImageSliderSlide {...defaultProps} caption={defaultCaption} data-test="data-test" loading="lazy" />)

    const image = screen.getByRole('presentation')

    expect(image).toHaveAttribute('data-test', 'data-test')
    expect(image).toHaveAttribute('loading', 'lazy')
  })

  it('renders a figure element with caption', () => {
    render(<ImageSliderSlide {...defaultProps} caption={defaultCaption} />)

    const figure = screen.getByRole('figure')

    expect(figure).toBeInTheDocument()
    expect(figure).toHaveTextContent(defaultCaption)
  })

  it('renders no aspectRatio class name by default', () => {
    render(<ImageSliderSlide {...defaultProps} />)

    const image = screen.getByRole('presentation')

    expect(image).toHaveAttribute('class', 'ams-image')
  })

  it('renders an extra class name on the slide when caption', () => {
    render(<ImageSliderSlide {...defaultProps} caption={defaultCaption} className="extra" />)

    const slide = screen.getByRole('tabpanel')

    expect(slide).toHaveClass('ams-image-slider__slide extra')
  })

  it('renders the class name for aspectRatio ‘3:4’', () => {
    render(<ImageSliderSlide {...defaultProps} aspectRatio="3:4" />)

    const image = screen.getByRole('presentation')

    expect(image).toHaveClass('ams-aspect-ratio-3-4')
  })

  it('renders the figure class name when caption', () => {
    render(<ImageSliderSlide {...defaultProps} caption={defaultCaption} />)

    const figure = screen.getByRole('figure')

    expect(figure).toHaveClass('ams-image-slider__figure')
  })

  it('sets the id', () => {
    render(<ImageSliderSlide {...defaultProps} id="panel-3" />)

    const slide = screen.getByRole('tabpanel')

    expect(slide).toHaveAttribute('id', 'panel-3')
  })

  it('sets aria-roledescription ‘slide’', () => {
    render(<ImageSliderSlide {...defaultProps} />)

    const slide = screen.getByRole('tabpanel')

    expect(slide).toHaveAttribute('aria-roledescription', 'slide')
  })

  it('sets tabindex ‘0’ when it is current', () => {
    render(<ImageSliderSlide {...defaultProps} />)

    const slide = screen.getByRole('tabpanel')

    expect(slide).toHaveAttribute('tabindex', '0')
  })

  it('sets tabindex ‘-1’ when it is not current', () => {
    render(<ImageSliderSlide {...defaultProps} index={1} />)

    const slide = screen.getByRole('tabpanel', { hidden: true })

    expect(slide).toHaveAttribute('tabindex', '-1')
  })

  it('links the slide to its tab with aria-labelledby', () => {
    render(<ImageSliderSlide {...defaultProps} tabId="tab-3" />)

    const slide = screen.getByRole('tabpanel')

    expect(slide).toHaveAttribute('aria-labelledby', 'tab-3')
  })

  it('does not render a figure element without caption', () => {
    render(<ImageSliderSlide {...defaultProps} />)

    const figure = screen.queryByRole('figure')

    expect(figure).not.toBeInTheDocument()
  })

  it('hides a captioned slide from assistive technologies when it is not current', () => {
    render(<ImageSliderSlide caption={defaultCaption} {...defaultProps} index={1} />)

    const slide = screen.getByRole('tabpanel', { hidden: true })

    expect(slide).toHaveAttribute('aria-hidden', 'true')
  })

  it('keeps a captioned current slide visible to assistive technologies', () => {
    render(<ImageSliderSlide caption={defaultCaption} {...defaultProps} />)

    const slide = screen.getByRole('tabpanel')

    expect(slide).not.toHaveAttribute('aria-hidden')
  })

  it('hides a slide without caption from assistive technologies unless current', () => {
    render(<ImageSliderSlide {...defaultProps} index={1} />)

    const slide = screen.getByRole('tabpanel', { hidden: true })

    expect(slide).toHaveAttribute('aria-hidden', 'true')
  })

  it('keeps a current slide without caption visible to assistive technologies', () => {
    render(<ImageSliderSlide {...defaultProps} />)

    const slide = screen.getByRole('tabpanel')

    expect(slide).not.toHaveAttribute('aria-hidden')
  })
})
