/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { ariaRoleForTag } from '../common/accessibility'
import { Spotlight, spotlightColors, spotlightTags } from './Spotlight'

describe('Spotlight', () => {
  it('renders', () => {
    const { container } = render(<Spotlight />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<Spotlight />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-spotlight')
  })

  it('renders an extra class name', () => {
    const { container } = render(<Spotlight className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-spotlight extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()

    const { container } = render(<Spotlight ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<Spotlight aria-hidden="false" data-test="data-test" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  spotlightTags.forEach((tag) => {
    it(`renders a ${tag} element for as ‘${tag}’`, () => {
      const { container } = render(
        <Spotlight aria-label={tag === 'section' ? 'Accessible name' : undefined} as={tag} />,
      )

      const component = tag === 'div' ? container.querySelector(tag) : screen.getByRole(ariaRoleForTag[tag])

      expect(component).toBeInTheDocument()
    })
  })

  spotlightColors.map((color) =>
    it(`renders the class name for color ‘${color}’`, () => {
      const { container } = render(<Spotlight color={color} />)

      const component = container.querySelector(':only-child')

      expect(component).toHaveClass(`ams-spotlight--${color}`)
    }),
  )
})
