import type { RefObject } from 'react'

import { describe, expect, it, vi } from 'vitest'

import { setCurrentSlideIdToVisibleSlide } from './setCurrentSlideIdToVisibleSlide'

describe('setCurrentSlideIdToVisibleSlide', () => {
  it('calls setCurrentSlideId with the index of the intersecting element', () => {
    const setCurrentSlideId = vi.fn()
    const element1 = {} as HTMLElement
    const element2 = {} as HTMLElement
    const ref = { current: { children: [element1, element2] } } as unknown as RefObject<HTMLDivElement>
    const observations = [
      { isIntersecting: false, target: element1 } as unknown as IntersectionObserverEntry,
      { isIntersecting: true, target: element2 } as unknown as IntersectionObserverEntry,
    ]

    setCurrentSlideIdToVisibleSlide({ observations, ref, setCurrentSlideId })

    expect(setCurrentSlideId).toHaveBeenCalledWith(1)
  })

  it('does not call setCurrentSlideId when no element is intersecting', () => {
    const setCurrentSlideId = vi.fn()
    const element1 = {} as HTMLElement
    const element2 = {} as HTMLElement
    const ref = { current: { children: [element1, element2] } } as unknown as RefObject<HTMLDivElement>
    const observations = [
      { isIntersecting: false, target: element1 } as unknown as IntersectionObserverEntry,
      { isIntersecting: false, target: element2 } as unknown as IntersectionObserverEntry,
    ]

    setCurrentSlideIdToVisibleSlide({ observations, ref, setCurrentSlideId })

    expect(setCurrentSlideId).not.toHaveBeenCalled()
  })

  it('returns undefined for an empty children array', () => {
    const setCurrentSlideId = vi.fn()
    const ref = { current: { children: [] } } as unknown as RefObject<HTMLDivElement>
    const observations = [{ isIntersecting: true, target: {} } as IntersectionObserverEntry]

    const result = setCurrentSlideIdToVisibleSlide({ observations, ref, setCurrentSlideId })

    expect(result).toBeUndefined()
  })

  it('returns undefined when ref.current is null', () => {
    const setCurrentSlideId = vi.fn()
    const ref = { current: null } as unknown as RefObject<HTMLDivElement>
    const observations = [{ isIntersecting: true, target: {} } as IntersectionObserverEntry]

    const result = setCurrentSlideIdToVisibleSlide({ observations, ref, setCurrentSlideId })

    expect(result).toBeUndefined()
  })
})
