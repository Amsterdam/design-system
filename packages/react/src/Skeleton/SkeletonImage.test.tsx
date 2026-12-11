/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { aspectRatioOptions } from '../common/types'
import { generateAspectRatioClass } from '../Image/generateAspectRatioClass'
import { SkeletonImage } from './SkeletonImage'

describe('Skeleton.Image', () => {
  it('renders', () => {
    const { container } = render(<SkeletonImage />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<SkeletonImage />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-skeleton__image')
  })

  it('renders an extra class name', () => {
    const { container } = render(<SkeletonImage className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-skeleton__image extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()

    const { container } = render(<SkeletonImage ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<SkeletonImage data-test="data-test" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  aspectRatioOptions.forEach((aspectRatio) => {
    it(`renders the class name for aspectRatio ‘${aspectRatio}’`, () => {
      const { container } = render(<SkeletonImage aspectRatio={aspectRatio} />)

      const component = container.querySelector(':only-child')
      const aspectRatioClass = generateAspectRatioClass(aspectRatio)

      expect(aspectRatioClass).toBeTruthy()
      expect(component).toHaveClass(aspectRatioClass as string)
    })
  })
})
