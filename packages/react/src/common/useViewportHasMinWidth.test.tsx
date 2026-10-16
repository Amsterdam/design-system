/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import useViewportHasMinWidth, { BREAKPOINTS } from './useViewportHasMinWidth'

const convertMediaQueryToPx = (query: string) => {
  const match = query.match(/[+-]?\d+(\.\d+)?/g)
  const widthInRem = match ? parseFloat(match[0]) : 0
  return widthInRem * 16 // Convert rem to px
}

const testMatchFunction = (query: string) => window.innerWidth >= convertMediaQueryToPx(query)

Object.defineProperty(window, 'matchMedia', {
  value: vi.fn().mockImplementation((query) => ({
    addEventListener: vi.fn(),
    matches: testMatchFunction(query),
    removeEventListener: vi.fn(),
  })),
  writable: true,
})

describe('useViewportHasMinWidth', () => {
  it('returns false when the window width is less than the medium breakpoint', () => {
    window.innerWidth = convertMediaQueryToPx(BREAKPOINTS.medium) - 1
    const { result } = renderHook(() => useViewportHasMinWidth('medium'))
    expect(result.current).toBe(false)
  })

  it('returns true when the window width is greater than the medium breakpoint', () => {
    window.innerWidth = convertMediaQueryToPx(BREAKPOINTS.medium) + 1
    const { result } = renderHook(() => useViewportHasMinWidth('medium'))
    expect(result.current).toBe(true)
  })

  it('returns false when the window width is less than the wide breakpoint', () => {
    window.innerWidth = convertMediaQueryToPx(BREAKPOINTS.wide) - 1
    const { result } = renderHook(() => useViewportHasMinWidth('wide'))
    expect(result.current).toBe(false)
  })

  it('returns true when the window width is greater than the wide breakpoint', () => {
    window.innerWidth = convertMediaQueryToPx(BREAKPOINTS.wide) + 1
    const { result } = renderHook(() => useViewportHasMinWidth('wide'))
    expect(result.current).toBe(true)
  })

  it('removes the event listener when the hook unmounts', () => {
    const removeEventListener = vi.fn()

    vi.mocked(window.matchMedia).mockImplementation(
      (query) =>
        ({
          addEventListener: vi.fn(),
          matches: testMatchFunction(query),
          removeEventListener,
        }) as unknown as MediaQueryList,
    )

    try {
      const { unmount } = renderHook(() => useViewportHasMinWidth('medium'))
      unmount()
      expect(removeEventListener).toHaveBeenCalledWith('change', expect.any(Function))
    } finally {
      vi.mocked(window.matchMedia).mockImplementation(
        (query) =>
          ({
            addEventListener: vi.fn(),
            matches: testMatchFunction(query),
            removeEventListener: vi.fn(),
          }) as unknown as MediaQueryList,
      )
    }
  })
})
