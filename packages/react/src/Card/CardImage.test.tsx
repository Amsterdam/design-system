/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { CardImage } from './CardImage'

describe('Card.Image', () => {
  it('renders', () => {
    render(<CardImage alt="" />)

    const component = screen.getByRole('presentation')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<CardImage alt="" />)

    const component = screen.getByRole('presentation')

    expect(component).toHaveClass('ams-card__image')
  })

  it('renders an extra class name', () => {
    render(<CardImage alt="" className="extra" />)

    const component = screen.getByRole('presentation')

    expect(component).toHaveClass('ams-card__image extra')
  })

  it('renders the Image class name', () => {
    render(<CardImage alt="" />)

    const component = screen.getByRole('presentation')

    expect(component).toHaveClass('ams-image')
  })

  it('renders the class name for aspectRatio', () => {
    render(<CardImage alt="" aspectRatio="3:4" />)

    const component = screen.getByRole('presentation')

    expect(component).toHaveClass('ams-card__image ams-aspect-ratio-3-4')
  })

  it('renders the class name for fit ‘contain’', () => {
    render(<CardImage alt="" fit="contain" />)

    const component = screen.getByRole('presentation')

    expect(component).toHaveClass('ams-image--contain')
  })

  it('renders the class name for fit ‘cover’ by default', () => {
    render(<CardImage alt="" />)

    const component = screen.getByRole('presentation')

    expect(component).not.toHaveClass('ams-image--contain')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLImageElement>()

    render(<CardImage alt="" ref={ref} />)

    const image = screen.getByRole('presentation')

    expect(ref.current).toBe(image)
  })

  it('passes additional props', () => {
    render(<CardImage alt="" aria-hidden={false} data-test="data-test" id="id" />)

    const image = screen.getByRole('presentation')

    expect(image).toHaveAttribute('aria-hidden', 'false')
    expect(image).toHaveAttribute('id', 'id')
    expect(image).toHaveAttribute('data-test', 'data-test')
  })
})
