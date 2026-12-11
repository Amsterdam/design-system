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

const defaultProps = { currentSlideId: 0, scrollToSlide: vi.fn(), thumbnails: thumbnails }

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

  it('renders the class name for aspectRatio ‘3:4’', () => {
    const portraitThumbnails = thumbnails.map((thumbnail) => ({ ...thumbnail, aspectRatio: '3:4' as const }))

    render(<ImageSliderThumbnails {...defaultProps} thumbnails={portraitThumbnails} />)

    const [firstThumbnail] = screen.getAllByRole('tab')

    expect(firstThumbnail).toHaveClass('ams-aspect-ratio-3-4')
  })

  it('renders no aspectRatio class name by default', () => {
    render(<ImageSliderThumbnails {...defaultProps} />)

    const [firstThumbnail] = screen.getAllByRole('tab')

    expect(firstThumbnail).not.toHaveClass('ams-aspect-ratio-3-4')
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

    expect(screen.getByRole('tab', { name: 'Afbeelding 1: One' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Afbeelding 2: Two' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Afbeelding 3: Three' })).toBeInTheDocument()
  })

  it('renders thumbnails', () => {
    const { container } = render(<ImageSliderThumbnails {...defaultProps} />)

    const thumbs = container.querySelectorAll('.ams-image-slider__thumbnail')

    expect(thumbs).toHaveLength(thumbnails.length)
  })

  it('renders src as the background image of each thumbnail', () => {
    render(<ImageSliderThumbnails {...defaultProps} />)

    const [firstThumbnail] = screen.getAllByRole('tab')

    expect(firstThumbnail).toHaveStyle({ backgroundImage: `url(${thumbnails[0].src})` })
  })

  it('sets aria-posinset to the position of each thumbnail', () => {
    render(<ImageSliderThumbnails {...defaultProps} />)

    const [firstThumbnail, secondThumbnail, thirdThumbnail] = screen.getAllByRole('tab')

    expect(firstThumbnail).toHaveAttribute('aria-posinset', '1')
    expect(secondThumbnail).toHaveAttribute('aria-posinset', '2')
    expect(thirdThumbnail).toHaveAttribute('aria-posinset', '3')
  })

  it('sets aria-setsize to the number of thumbnails', () => {
    render(<ImageSliderThumbnails {...defaultProps} />)

    const [firstThumbnail] = screen.getAllByRole('tab')

    expect(firstThumbnail).toHaveAttribute('aria-setsize', '3')
  })

  it('makes only the current thumbnail focusable with the Tab key', () => {
    render(<ImageSliderThumbnails {...defaultProps} currentSlideId={2} />)

    const [firstThumbnail, secondThumbnail, thirdThumbnail] = screen.getAllByRole('tab')

    expect(firstThumbnail).toHaveAttribute('tabindex', '-1')
    expect(secondThumbnail).toHaveAttribute('tabindex', '-1')
    expect(thirdThumbnail).toHaveAttribute('tabindex', '0')
  })

  it('calls scrollToSlide on ArrowRight', async () => {
    const scrollToSlide = vi.fn()

    const user = userEvent.setup()

    const { container } = render(<ImageSliderThumbnails {...defaultProps} scrollToSlide={scrollToSlide} />)

    const component = container.querySelector(':only-child') as HTMLElement

    const firstThumbnail = component.children[0] as HTMLElement
    firstThumbnail.focus()

    await user.keyboard('{ArrowRight}')

    expect(scrollToSlide).toHaveBeenCalledWith(1)
  })

  it('does not call scrollToSlide on ArrowRight at the last thumbnail', async () => {
    const scrollToSlide = vi.fn()

    const user = userEvent.setup()

    const { container } = render(
      <ImageSliderThumbnails {...defaultProps} currentSlideId={thumbnails.length - 1} scrollToSlide={scrollToSlide} />,
    )

    const component = container.querySelector(':only-child') as HTMLElement

    const lastThumbnail = component.children[thumbnails.length - 1] as HTMLElement
    lastThumbnail.focus()

    await user.keyboard('{ArrowRight}')

    expect(scrollToSlide).not.toHaveBeenCalled()
  })

  it('calls scrollToSlide on ArrowLeft', async () => {
    const scrollToSlide = vi.fn()

    const user = userEvent.setup()

    const { container } = render(
      <ImageSliderThumbnails {...defaultProps} currentSlideId={1} scrollToSlide={scrollToSlide} />,
    )

    const component = container.querySelector(':only-child') as HTMLElement

    const secondThumbnail = component.children[1] as HTMLElement
    secondThumbnail.focus()

    await user.keyboard('{ArrowLeft}')

    expect(scrollToSlide).toHaveBeenCalledWith(0)
  })

  it('does not call scrollToSlide on ArrowLeft at the first thumbnail', async () => {
    const scrollToSlide = vi.fn()

    const user = userEvent.setup()

    const { container } = render(
      <ImageSliderThumbnails {...defaultProps} currentSlideId={0} scrollToSlide={scrollToSlide} />,
    )

    const component = container.querySelector(':only-child') as HTMLElement

    const firstThumbnail = component.children[0] as HTMLElement
    firstThumbnail.focus()

    await user.keyboard('{ArrowLeft}')

    expect(scrollToSlide).not.toHaveBeenCalled()
  })

  it('calls scrollToSlide when a thumbnail is clicked', async () => {
    const scrollToSlide = vi.fn()

    const user = userEvent.setup()

    const { container } = render(<ImageSliderThumbnails {...defaultProps} scrollToSlide={scrollToSlide} />)

    const component = container.querySelector(':only-child') as HTMLElement

    const secondThumbnail = component.children[1] as HTMLElement

    await user.click(secondThumbnail)

    expect(scrollToSlide).toHaveBeenCalledWith(1)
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
