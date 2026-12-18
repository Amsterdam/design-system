/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import type { ImageSliderProps } from './ImageSlider'

import { ImageSliderThumbnails } from './ImageSliderThumbnails'

const thumbnails: ImageSliderProps['images'] = [
  { alt: 'One', src: 'https://picsum.photos/id/122/320/180' },
  { alt: 'Two', src: 'https://picsum.photos/id/101/320/180' },
  { alt: 'Three', src: 'https://picsum.photos/id/153/320/180' },
]

const defaultProps = { baseId: 'image-slider', currentSlideId: 0, goToSlide: vi.fn(), thumbnails: thumbnails }

describe('ImageSliderThumbnails', () => {
  it('renders', () => {
    const { container } = render(<ImageSliderThumbnails {...defaultProps} />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<ImageSliderThumbnails {...defaultProps} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-image-slider__thumbnails')
  })

  it('passes additional props', () => {
    const { container } = render(
      <ImageSliderThumbnails aria-hidden="false" data-test="data-test" id="id" {...defaultProps} />,
    )
    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders no aspectRatio class name by default', () => {
    render(<ImageSliderThumbnails {...defaultProps} />)

    const [firstThumbnail] = screen.getAllByRole('tab')
    const image = firstThumbnail.querySelector('.ams-image-slider__thumbnail-image')

    expect(image).not.toHaveClass('ams-aspect-ratio-3-4')
  })

  it('renders the class name for aspectRatio ‘3:4’', () => {
    const portraitThumbnails = thumbnails.map((thumbnail) => ({ ...thumbnail, aspectRatio: '3:4' as const }))

    render(<ImageSliderThumbnails {...defaultProps} thumbnails={portraitThumbnails} />)

    const [firstThumbnail] = screen.getAllByRole('tab')
    const image = firstThumbnail.querySelector('.ams-image-slider__thumbnail-image')

    expect(image).toHaveClass('ams-aspect-ratio-3-4')
  })

  it('renders the in-view class name only for the current thumbnail', () => {
    render(<ImageSliderThumbnails {...defaultProps} currentSlideId={1} />)

    const [firstThumbnail, secondThumbnail, thirdThumbnail] = screen.getAllByRole('tab')

    expect(firstThumbnail).not.toHaveClass('ams-image-slider__thumbnail--in-view')
    expect(secondThumbnail).toHaveClass('ams-image-slider__thumbnail--in-view')
    expect(thirdThumbnail).not.toHaveClass('ams-image-slider__thumbnail--in-view')
  })

  it('sets aria-selected ‘true’ only on the current thumbnail', () => {
    render(<ImageSliderThumbnails {...defaultProps} currentSlideId={1} />)

    const [firstThumbnail, secondThumbnail, thirdThumbnail] = screen.getAllByRole('tab')

    expect(firstThumbnail).toHaveAttribute('aria-selected', 'false')
    expect(secondThumbnail).toHaveAttribute('aria-selected', 'true')
    expect(thirdThumbnail).toHaveAttribute('aria-selected', 'false')
  })

  it('renders imageLabel in the accessible name of each thumbnail', () => {
    render(<ImageSliderThumbnails {...defaultProps} imageLabel="Afbeelding" />)

    expect(screen.getByRole('tab', { name: 'Afbeelding: One' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Afbeelding: Two' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Afbeelding: Three' })).toBeInTheDocument()
  })

  it('renders thumbnails', () => {
    const { container } = render(<ImageSliderThumbnails {...defaultProps} />)

    const thumbs = container.querySelectorAll('.ams-image-slider__thumbnail')

    expect(thumbs).toHaveLength(thumbnails.length)
  })

  it('renders src as the background image of each thumbnail', () => {
    render(<ImageSliderThumbnails {...defaultProps} />)

    const [firstThumbnail] = screen.getAllByRole('tab')
    const image = firstThumbnail.querySelector('.ams-image-slider__thumbnail-image')

    expect(image).toHaveStyle({ backgroundImage: `url(${thumbnails[0].src})` })
  })

  it('sets role ‘tablist’', () => {
    const { container } = render(<ImageSliderThumbnails {...defaultProps} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('role', 'tablist')
  })

  it('sets an id from baseId on each thumbnail', () => {
    render(<ImageSliderThumbnails {...defaultProps} baseId="slider" />)

    const [firstThumbnail, secondThumbnail, thirdThumbnail] = screen.getAllByRole('tab')

    expect(firstThumbnail).toHaveAttribute('id', 'slider-tab-0')
    expect(secondThumbnail).toHaveAttribute('id', 'slider-tab-1')
    expect(thirdThumbnail).toHaveAttribute('id', 'slider-tab-2')
  })

  it('links each thumbnail to its slide with aria-controls', () => {
    render(<ImageSliderThumbnails {...defaultProps} baseId="slider" />)

    const [firstThumbnail, secondThumbnail, thirdThumbnail] = screen.getAllByRole('tab')

    expect(firstThumbnail).toHaveAttribute('aria-controls', 'slider-panel-0')
    expect(secondThumbnail).toHaveAttribute('aria-controls', 'slider-panel-1')
    expect(thirdThumbnail).toHaveAttribute('aria-controls', 'slider-panel-2')
  })

  it('renders the name of each thumbnail as visually hidden text', () => {
    render(<ImageSliderThumbnails {...defaultProps} imageLabel="Afbeelding" />)

    const name = screen.getByText('Afbeelding: One')

    expect(name).toHaveClass('ams-visually-hidden')
  })

  it('makes only the current thumbnail focusable with the Tab key', () => {
    render(<ImageSliderThumbnails {...defaultProps} currentSlideId={2} />)

    const [firstThumbnail, secondThumbnail, thirdThumbnail] = screen.getAllByRole('tab')

    expect(firstThumbnail).toHaveAttribute('tabindex', '-1')
    expect(secondThumbnail).toHaveAttribute('tabindex', '-1')
    expect(thirdThumbnail).toHaveAttribute('tabindex', '0')
  })

  it('calls goToSlide on ArrowRight', async () => {
    const goToSlide = vi.fn()

    const user = userEvent.setup()

    const { container } = render(<ImageSliderThumbnails {...defaultProps} goToSlide={goToSlide} />)

    const component = container.querySelector(':only-child') as HTMLElement

    const firstThumbnail = component.children[0] as HTMLElement
    firstThumbnail.focus()

    await user.keyboard('{ArrowRight}')

    expect(goToSlide).toHaveBeenCalledWith(1)
  })

  it('does not call goToSlide on ArrowRight at the last thumbnail', async () => {
    const goToSlide = vi.fn()

    const user = userEvent.setup()

    const { container } = render(
      <ImageSliderThumbnails {...defaultProps} currentSlideId={thumbnails.length - 1} goToSlide={goToSlide} />,
    )

    const component = container.querySelector(':only-child') as HTMLElement

    const lastThumbnail = component.children[thumbnails.length - 1] as HTMLElement
    lastThumbnail.focus()

    await user.keyboard('{ArrowRight}')

    expect(goToSlide).not.toHaveBeenCalled()
  })

  it('calls goToSlide on ArrowLeft', async () => {
    const goToSlide = vi.fn()

    const user = userEvent.setup()

    const { container } = render(<ImageSliderThumbnails {...defaultProps} currentSlideId={1} goToSlide={goToSlide} />)

    const component = container.querySelector(':only-child') as HTMLElement

    const secondThumbnail = component.children[1] as HTMLElement
    secondThumbnail.focus()

    await user.keyboard('{ArrowLeft}')

    expect(goToSlide).toHaveBeenCalledWith(0)
  })

  it('does not call goToSlide on ArrowLeft at the first thumbnail', async () => {
    const goToSlide = vi.fn()

    const user = userEvent.setup()

    const { container } = render(<ImageSliderThumbnails {...defaultProps} currentSlideId={0} goToSlide={goToSlide} />)

    const component = container.querySelector(':only-child') as HTMLElement

    const firstThumbnail = component.children[0] as HTMLElement
    firstThumbnail.focus()

    await user.keyboard('{ArrowLeft}')

    expect(goToSlide).not.toHaveBeenCalled()
  })

  it('calls goToSlide when a thumbnail is clicked', async () => {
    const goToSlide = vi.fn()

    const user = userEvent.setup()

    const { container } = render(<ImageSliderThumbnails {...defaultProps} goToSlide={goToSlide} />)

    const component = container.querySelector(':only-child') as HTMLElement

    const secondThumbnail = component.children[1] as HTMLElement

    await user.click(secondThumbnail)

    expect(goToSlide).toHaveBeenCalledWith(1)
  })

  it('moves focus to the next thumbnail with ArrowRight', async () => {
    const user = userEvent.setup()

    render(<ImageSliderThumbnails {...defaultProps} />)

    const [firstThumbnail, secondThumbnail] = screen.getAllByRole('tab')

    firstThumbnail.focus()

    await user.keyboard('{ArrowRight}')

    expect(secondThumbnail).toHaveFocus()
  })

  it('moves focus to the previous thumbnail with ArrowLeft', async () => {
    const user = userEvent.setup()

    render(<ImageSliderThumbnails {...defaultProps} currentSlideId={1} />)

    const [firstThumbnail, secondThumbnail] = screen.getAllByRole('tab')

    secondThumbnail.focus()

    await user.keyboard('{ArrowLeft}')

    expect(firstThumbnail).toHaveFocus()
  })
})
