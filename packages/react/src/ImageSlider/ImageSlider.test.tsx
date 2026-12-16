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

type ObserverCallback = ConstructorParameters<typeof IntersectionObserver>[0]

// Returns a function that reports a slide as in view to the next IntersectionObserver that is created
const captureObserverCallback = () => {
  let callback: ObserverCallback = () => {}

  vi.mocked(window.IntersectionObserver).mockImplementationOnce(function (observerCallback: ObserverCallback) {
    callback = observerCallback

    return { disconnect: vi.fn(), observe: vi.fn(), unobserve: vi.fn() } as unknown as IntersectionObserver
  })

  return (slide: Element) =>
    act(() =>
      callback(
        [{ isIntersecting: true, target: slide } as unknown as IntersectionObserverEntry],
        {} as IntersectionObserver,
      ),
    )
}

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
    const ref = createRef<HTMLElement>()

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

  it('renders a custom imageLabel', () => {
    render(<ImageSlider imageLabel="Image" images={images} />)

    const thumbnail = screen.getByRole('tab', { name: 'Image: One' })

    expect(thumbnail).toBeInTheDocument()
  })

  it('renders a custom accessibleName', () => {
    render(<ImageSlider accessibleName="Photos of the bridge" images={images} />)

    const component = screen.getByRole('region', { name: 'Photos of the bridge' })

    expect(component).toHaveClass('ams-image-slider')
  })

  it('renders thumbnails', () => {
    const { container } = render(<ImageSlider images={images} />)

    expect(container.querySelector('.ams-image-slider__thumbnails')).toBeInTheDocument()
  })

  it('shows the first image by default', () => {
    render(<ImageSlider images={images} />)

    const [firstSlide, secondSlide, thirdSlide] = screen.getAllByRole('tabpanel', { hidden: true })

    expect(firstSlide).not.toHaveAttribute('aria-hidden')
    expect(secondSlide).toHaveAttribute('aria-hidden', 'true')
    expect(thirdSlide).toHaveAttribute('aria-hidden', 'true')

    const firstImage = screen.getByAltText('One') as HTMLImageElement
    const secondImage = screen.getByAltText('Two') as HTMLImageElement
    const thirdImage = screen.getByAltText('Three') as HTMLImageElement

    expect(firstImage.src).toBe('https://picsum.photos/id/122/320/180')
    expect(secondImage.src).toBe('https://picsum.photos/id/101/320/180')
    expect(thirdImage.src).toBe('https://picsum.photos/id/153/320/180')
  })

  it('scrolls to the next image when the next button is clicked', async () => {
    const user = userEvent.setup()

    render(<ImageSlider controls images={images} />)

    const nextButton = screen.getByRole('button', { name: 'Volgende' })
    const previousButton = screen.getByRole('button', { name: 'Vorige' })

    // At the start, previous button is disabled
    expect(previousButton).toBeDisabled()
    expect(nextButton).not.toBeDisabled()

    expect(scrollIntoView).not.toHaveBeenCalled()

    await user.click(nextButton)
    await user.click(nextButton)

    expect(scrollIntoView).toHaveBeenCalledTimes(2)
  })

  it('renders custom nextLabel and previousLabel', () => {
    render(<ImageSlider controls images={images} nextLabel="Next image" previousLabel="Previous image" />)

    const nextButton = screen.getByRole('button', { name: 'Next image' })
    const previousButton = screen.getByRole('button', { name: 'Previous image' })

    expect(nextButton).toBeInTheDocument()
    expect(previousButton).toBeInTheDocument()
  })

  it('renders a default accessibleName', () => {
    render(<ImageSlider images={images} />)

    const component = screen.getByRole('region', { name: 'Afbeeldingen' })

    expect(component).toHaveClass('ams-image-slider')
  })

  it('renders a default imageLabel', () => {
    render(<ImageSlider images={images} />)

    const thumbnail = screen.getByRole('tab', { name: 'Afbeelding: One' })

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

  it('sets aria-live ‘polite’ on the scroller', () => {
    const { container } = render(<ImageSlider images={images} />)

    const scroller = container.querySelector('.ams-image-slider__scroller')

    expect(scroller).toHaveAttribute('aria-live', 'polite')
  })

  it('links each thumbnail to its slide with aria-controls', () => {
    render(<ImageSlider images={images} />)

    const thumbnails = screen.getAllByRole('tab')
    const slides = screen.getAllByRole('tabpanel', { hidden: true })

    thumbnails.forEach((thumbnail, index) => {
      expect(thumbnail).toHaveAttribute('aria-controls', slides[index].id)
    })
  })

  it('links each slide to its thumbnail with aria-labelledby', () => {
    render(<ImageSlider images={images} />)

    const thumbnails = screen.getAllByRole('tab')
    const slides = screen.getAllByRole('tabpanel', { hidden: true })

    slides.forEach((slide, index) => {
      expect(slide).toHaveAttribute('aria-labelledby', thumbnails[index].id)
    })
  })

  it('renders accessibleName as visually hidden text', () => {
    render(<ImageSlider accessibleName="Photos of the bridge" images={images} />)

    const name = screen.getByText('Photos of the bridge')

    expect(name).toHaveClass('ams-visually-hidden')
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

    render(<ImageSlider images={images} />)

    const thumbnails = screen.getAllByRole('tab')

    const scrollIntoViewCallCountAfterRender = scrollIntoView.mock.calls.length

    await user.click(thumbnails[1])

    expect(scrollIntoView).toHaveBeenCalledTimes(scrollIntoViewCallCountAfterRender + 1)
  })

  it('shows the matching slide at once when a thumbnail is clicked', async () => {
    const user = userEvent.setup()

    render(<ImageSlider images={images} />)

    const thumbnails = screen.getAllByRole('tab')
    const slides = screen.getAllByRole('tabpanel', { hidden: true })

    await user.click(thumbnails[1])

    expect(slides[0]).toHaveAttribute('aria-hidden', 'true')
    expect(slides[1]).not.toHaveAttribute('aria-hidden')
  })

  it('follows the slide in view after a click on the current thumbnail', async () => {
    const user = userEvent.setup()
    const reportSlideInView = captureObserverCallback()

    render(<ImageSlider images={images} />)

    const thumbnails = screen.getAllByRole('tab')
    const slides = screen.getAllByRole('tabpanel', { hidden: true })

    // The current slide is already in view, so this click does not scroll and no scrollend event follows.
    await user.click(thumbnails[0])
    reportSlideInView(slides[1])

    expect(thumbnails[1]).toHaveAttribute('aria-selected', 'true')
  })

  it('keeps the selected slide while it scrolls into view', async () => {
    const user = userEvent.setup()
    const reportSlideInView = captureObserverCallback()

    render(<ImageSlider images={images} />)

    const thumbnails = screen.getAllByRole('tab')
    const slides = screen.getAllByRole('tabpanel', { hidden: true })

    await user.click(thumbnails[2])
    // On its way to the third slide, the scroller passes the second one.
    reportSlideInView(slides[1])

    expect(thumbnails[2]).toHaveAttribute('aria-selected', 'true')
  })

  it('follows the slide in view again when the scroll ends', async () => {
    const user = userEvent.setup()
    const reportSlideInView = captureObserverCallback()

    const { container } = render(<ImageSlider images={images} />)

    const scroller = container.querySelector('.ams-image-slider__scroller')!
    const thumbnails = screen.getAllByRole('tab')
    const slides = screen.getAllByRole('tabpanel', { hidden: true })

    await user.click(thumbnails[2])
    act(() => {
      scroller.dispatchEvent(new Event('scrollend'))
    })
    reportSlideInView(slides[1])

    expect(thumbnails[1]).toHaveAttribute('aria-selected', 'true')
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

      const { container } = render(<ImageSlider controls images={images} />)

      const scroller = container.querySelector('.ams-image-slider__scroller')!

      act(() => {
        observerCallback!([{ isIntersecting: true, target: scroller.children[1] } as IntersectionObserverEntry])
      })

      const previousButton = screen.getByRole('button', { name: 'Vorige' })
      expect(previousButton).not.toBeDisabled()

      await user.click(previousButton)
      expect(scrollIntoView).toHaveBeenCalled()
    } finally {
      window.IntersectionObserver = originalIntersectionObserver
    }
  })
})
