/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

import type { ImageSliderProps } from './ImageSlider'

import { ImageSlider } from './ImageSlider'
import { scrollToCurrentSlideOnResize } from './utils/scrollToCurrentSlideOnResize'

vi.mock('./utils/scrollToCurrentSlideOnResize', () => ({
  scrollToCurrentSlideOnResize: vi.fn(),
}))

// Mock implementation of IntersectionObserver
window.IntersectionObserver = vi.fn(function () {
  return {
    disconnect: vi.fn(),
    observe: vi.fn(),
    root: null,
    rootMargin: '',
    scrollMargin: '',
    takeRecords: vi.fn(),
    thresholds: [],
    unobserve: vi.fn(),
  }
})

const scrollIntoView = vi.fn()

// Mock scrollIntoView, which scrollToSlide uses to bring the current slide into view
Element.prototype.scrollIntoView = scrollIntoView

const images: ImageSliderProps['images'] = [
  { alt: 'One', src: 'https://picsum.photos/id/122/320/180' },
  { alt: 'Two', src: 'https://picsum.photos/id/101/320/180' },
  { alt: 'Three', src: 'https://picsum.photos/id/153/320/180' },
]

// All functionality that relies on IntersectionObserver, like setting aria-hidden and showing an image
// by clicking on the thumbnail button, cannot be properly tested here because IntersectionObserver is not implemented in JSDom.
// These tests are covered in Storybook interaction tests: storybook/src/components/ImageSlider/ImageSlider.test.stories.tsx
// The window resize functionality is currently not tested anywhere, because this is difficult in both environments.

describe('ImageSlider', () => {
  it('renders', () => {
    const { container } = render(<ImageSlider images={images} />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<ImageSlider images={images} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-image-slider')
  })

  it('renders an extra class name', () => {
    const { container } = render(<ImageSlider className="extra" images={images} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-image-slider extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()

    const { container } = render(<ImageSlider images={images} ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<ImageSlider aria-hidden="false" data-test="data-test" id="id" images={images} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('shows the first image by default', () => {
    const { getByAltText } = render(<ImageSlider images={images} />)

    const firstImage = getByAltText('One') as HTMLImageElement
    const secondImage = getByAltText('Two') as HTMLImageElement
    const thirdImage = getByAltText('Three') as HTMLImageElement

    expect(firstImage).not.toHaveAttribute('aria-hidden', 'true')
    expect(secondImage).toHaveAttribute('aria-hidden', 'true')
    expect(thirdImage).toHaveAttribute('aria-hidden', 'true')

    expect(firstImage.src).toBe('https://picsum.photos/id/122/320/180')
    expect(secondImage.src).toBe('https://picsum.photos/id/101/320/180')
    expect(thirdImage.src).toBe('https://picsum.photos/id/153/320/180')
  })

  it('scrolls to the next image when the next button is clicked', async () => {
    const user = userEvent.setup()

    const { getByRole } = render(<ImageSlider controls images={images} />)

    const nextButton = getByRole('button', { name: 'Volgende' })
    const previousButton = getByRole('button', { name: 'Vorige' })

    // At the start, previous button is disabled
    expect(previousButton).toBeDisabled()
    expect(nextButton).not.toBeDisabled()

    expect(scrollIntoView).not.toHaveBeenCalled()

    await user.click(nextButton)
    await user.click(nextButton)

    expect(scrollIntoView).toHaveBeenCalledTimes(2)
  })

  it('renders custom nextLabel and previousLabel', () => {
    const { getByRole } = render(
      <ImageSlider controls images={images} nextLabel="Next image" previousLabel="Previous image" />,
    )

    const nextButton = getByRole('button', { name: 'Next image' })
    const previousButton = getByRole('button', { name: 'Previous image' })

    expect(nextButton).toBeInTheDocument()
    expect(previousButton).toBeInTheDocument()
  })

  it('renders a custom imageLabel', () => {
    render(<ImageSlider imageLabel="Image" images={images} />)

    const thumbnail = screen.getByRole('tab', { name: 'Image 1: One' })

    expect(thumbnail).toBeInTheDocument()
  })

  it('renders thumbnails', () => {
    const { container } = render(<ImageSlider images={images} />)

    expect(container.querySelector('.ams-image-slider__thumbnails')).toBeInTheDocument()
  })

  it('renders a default imageLabel', () => {
    render(<ImageSlider images={images} />)

    const thumbnail = screen.getByRole('tab', { name: 'Afbeelding 1: One' })

    expect(thumbnail).toBeInTheDocument()
  })

  it('renders a default nextLabel', () => {
    render(<ImageSlider controls images={images} />)

    const button = screen.getByRole('button', { name: 'Volgende' })

    expect(button).toBeInTheDocument()
  })

  it('renders a default previousLabel', () => {
    render(<ImageSlider controls images={images} />)

    const button = screen.getByRole('button', { name: 'Vorige' })

    expect(button).toBeInTheDocument()
  })

  it('sets aria-roledescription ‘carousel’', () => {
    const { container } = render(<ImageSlider images={images} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-roledescription', 'carousel')
  })

  it('sets aria-live ‘polite’ on the group of images', () => {
    render(<ImageSlider images={images} />)

    const group = screen.getByRole('group')

    expect(group).toHaveAttribute('aria-live', 'polite')
  })

  it('sets tabindex ‘0’ on the group of images', () => {
    render(<ImageSlider images={images} />)

    const group = screen.getByRole('group')

    expect(group).toHaveAttribute('tabindex', '0')
  })

  it('scrolls to the current slide when the window is resized', () => {
    vi.useFakeTimers()
    try {
      render(<ImageSlider images={images} />)
      act(() => {
        window.dispatchEvent(new Event('resize'))
        vi.advanceTimersByTime(100)
      })
      expect(scrollToCurrentSlideOnResize).toHaveBeenCalled()
    } finally {
      vi.useRealTimers()
    }
  })

  it('does not render controls by default', () => {
    const { container } = render(<ImageSlider images={images} />)

    const controls = container.querySelector('.ams-image-slider__controls')

    expect(controls).not.toBeInTheDocument()
  })

  it('renders controls when controls', () => {
    const { container } = render(<ImageSlider controls images={images} />)

    const controls = container.querySelector('.ams-image-slider__controls')

    expect(controls).toBeInTheDocument()
  })

  it('renders nothing without images', () => {
    const { container } = render(<ImageSlider images={[]} />)

    expect(container).toBeEmptyDOMElement()
  })

  it('scrolls to the matching slide when a thumbnail is clicked', async () => {
    scrollIntoView.mockClear()
    const user = userEvent.setup()

    const { getAllByRole } = render(<ImageSlider images={images} />)

    const thumbnails = getAllByRole('tab')

    const scrollIntoViewCallCountAfterRender = scrollIntoView.mock.calls.length

    await user.click(thumbnails[1])

    expect(scrollIntoView).toHaveBeenCalledTimes(scrollIntoViewCallCountAfterRender + 1)
  })

  it('enables the previous button when a later slide becomes visible', async () => {
    let observerCallback: ((entries: IntersectionObserverEntry[]) => void) | undefined

    const originalIntersectionObserver = window.IntersectionObserver
    window.IntersectionObserver = vi.fn(function (cb) {
      observerCallback = cb
      return {
        disconnect: vi.fn(),
        observe: vi.fn(),
        root: null,
        rootMargin: '',
        takeRecords: vi.fn(),
        thresholds: [],
        unobserve: vi.fn(),
      }
    }) as unknown as typeof IntersectionObserver

    try {
      scrollIntoView.mockClear()
      const user = userEvent.setup()

      const { container, getByRole } = render(<ImageSlider controls images={images} />)

      const scroller = container.querySelector('.ams-image-slider__scroller')!

      act(() => {
        observerCallback!([{ isIntersecting: true, target: scroller.children[1] } as IntersectionObserverEntry])
      })

      const previousButton = getByRole('button', { name: 'Vorige' })
      expect(previousButton).not.toBeDisabled()

      await user.click(previousButton)
      expect(scrollIntoView).toHaveBeenCalled()
    } finally {
      window.IntersectionObserver = originalIntersectionObserver
    }
  })
})
