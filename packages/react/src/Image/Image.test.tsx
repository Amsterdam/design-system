/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { aspectRatioOptions } from '../common/types'
import { generateAspectRatioClass } from './generateAspectRatioClass'
import { Image } from './Image'

describe('Image', () => {
  it('renders', () => {
    render(<Image alt="" />)

    const component = screen.getByRole('presentation')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<Image alt="" />)

    const component = screen.getByRole('presentation')

    expect(component).toHaveClass('ams-image')
  })

  it('renders an extra class name', () => {
    render(<Image alt="" className="extra" />)

    const component = screen.getByRole('presentation')

    expect(component).toHaveClass('ams-image extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLImageElement>()

    render(<Image alt="" ref={ref} />)

    const component = screen.getByRole('presentation')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<Image alt="" aria-hidden="false" data-test="data-test" id="id" />)

    const component = screen.getByRole('presentation')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders no aspectRatio class name by default', () => {
    render(<Image alt="" />)

    const component = screen.getByRole('presentation')

    expect(component).toHaveAttribute('class', 'ams-image')
  })

  aspectRatioOptions.forEach((aspectRatio) => {
    it(`renders the class names for aspectRatio ‘${aspectRatio}’`, () => {
      render(<Image alt="" aspectRatio={aspectRatio} />)

      const component = screen.getByRole('presentation')

      const aspectRatioClass = generateAspectRatioClass(aspectRatio) || ''
      expect(component).toHaveClass(aspectRatioClass)
    })
  })

  it('renders the class name for fit ‘contain’', () => {
    render(<Image alt="" fit="contain" />)

    const component = screen.getByRole('presentation')

    expect(component).toHaveClass('ams-image--contain')
  })

  it('renders no fit class name by default', () => {
    render(<Image alt="" />)

    const component = screen.getByRole('presentation')

    expect(component).not.toHaveClass('ams-image--contain')
  })

  it('renders alt as its accessible name', () => {
    render(<Image alt="Een brug over de gracht" />)

    const component = screen.getByRole('img', { name: 'Een brug over de gracht' })

    expect(component).toHaveAttribute('alt', 'Een brug over de gracht')
  })

  it('sets width ‘600’ by default', () => {
    render(<Image alt="" />)

    const component = screen.getByRole('presentation')

    expect(component).toHaveAttribute('width', '600')
  })

  it('sets a custom width', () => {
    render(<Image alt="" width={300} />)

    const component = screen.getByRole('presentation')

    expect(component).toHaveAttribute('width', '300')
  })
})
