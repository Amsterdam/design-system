/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { SVGProps } from 'react'

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import type { LogoBrandConfig } from './Logo'

const TestLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 128 32" xmlns="http://www.w3.org/2000/svg" {...props} />
)

import { Logo } from './Logo'

describe('Logo', () => {
  it('renders', () => {
    const { container } = render(<Logo />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<Logo />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-logo')
  })

  it('renders an extra class name', () => {
    const { container } = render(<Logo className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-logo extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<SVGSVGElement>()

    const { container } = render(<Logo ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<Logo aria-hidden="false" data-test="data-test" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders the logo for brand ‘amsterdam-english’', () => {
    render(<Logo brand="amsterdam-english" />)

    const component = screen.getByRole('img', { name: 'City of Amsterdam logo' })

    expect(component).toBeInTheDocument()
  })

  it('renders the logo for brand ‘ggd-amsterdam’', () => {
    render(<Logo brand="ggd-amsterdam" />)

    const component = screen.getByRole('img', { name: 'GGD Amsterdam logo' })

    expect(component).toBeInTheDocument()
  })

  it('renders the logo for brand ‘ggd-amsterdam-inspectie’', () => {
    render(<Logo brand="ggd-amsterdam-inspectie" />)

    const component = screen.getByRole('img', { name: 'GGD Amsterdam Inspectie logo' })

    expect(component).toBeInTheDocument()
  })

  it('renders the logo for brand ‘museum-weesp’', () => {
    render(<Logo brand="museum-weesp" />)

    const component = screen.getByRole('img', { name: 'Gemeente Amsterdam Museum Weesp logo' })

    expect(component).toBeInTheDocument()
  })

  it('renders the logo for brand ‘stadsarchief’', () => {
    render(<Logo brand="stadsarchief" />)

    const component = screen.getByRole('img', { name: 'Gemeente Amsterdam Stadsarchief logo' })

    expect(component).toBeInTheDocument()
  })

  it('renders the logo for brand ‘stadsbank-van-lening’', () => {
    render(<Logo brand="stadsbank-van-lening" />)

    const component = screen.getByRole('img', { name: 'Gemeente Amsterdam Stadsbank van Lening logo' })

    expect(component).toBeInTheDocument()
  })

  it('renders the logo for brand ‘vga-verzekeringen’', () => {
    render(<Logo brand="vga-verzekeringen" />)

    const component = screen.getByRole('img', { name: 'Gemeente Amsterdam VGA Verzekeringen logo' })

    expect(component).toBeInTheDocument()
  })

  it('renders a custom logo from a brand object', () => {
    const testLogo: LogoBrandConfig = {
      label: 'Test logo',
      svg: TestLogo,
    }

    const { container } = render(<Logo brand={testLogo} />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toHaveClass('ams-logo')
    expect(component).toHaveAttribute('aria-label', 'Test logo')
  })

  it('sets aria-label ‘Gemeente Amsterdam logo’ by default', () => {
    render(<Logo />)

    const component = screen.getByRole('img', { name: 'Gemeente Amsterdam logo' })

    expect(component).toBeInTheDocument()
  })

  it('uses a custom aria-label', () => {
    render(<Logo aria-label="Eigen label" />)

    const component = screen.getByRole('img', { name: 'Eigen label' })

    expect(component).toBeInTheDocument()
  })
})
