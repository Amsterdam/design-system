/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { ariaRoleForTag } from '../common/accessibility'
import { crossAlignOptions, mainAlignOptions } from '../common/types'
import { Row, rowGapSizes, rowTags } from './Row'

describe('Row', () => {
  it('renders', () => {
    const { container } = render(<Row />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<Row />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-row')
  })

  rowGapSizes.map((gap) =>
    it(`renders the class name for gap ‘${gap}’`, () => {
      const { container } = render(<Row gap={gap} />)

      const component = container.querySelector(':only-child')

      expect(component).toHaveClass(`ams-row--gap-${gap}`)
    }),
  )

  it('renders an extra class name', () => {
    const { container } = render(<Row className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-row extra')
  })

  it('renders the class name when wrap', () => {
    const { container } = render(<Row wrap />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-row--wrap')
  })

  rowTags.forEach((tag) => {
    it(`renders a ${tag} element for as ‘${tag}’`, () => {
      const { container } = render(<Row aria-label={tag === 'section' ? 'Accessible name' : undefined} as={tag} />)

      const component = tag === 'div' ? container.querySelector(tag) : screen.getByRole(ariaRoleForTag[tag])

      expect(component).toBeInTheDocument()
    })
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()

    const { container } = render(<Row ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  describe('align and alignVertical', () => {
    mainAlignOptions.map((align) =>
      it(`renders the class name for align ‘${align}’`, () => {
        const { container } = render(<Row align={align} />)

        const component = container.querySelector(':only-child')

        expect(component).toHaveClass(`ams-row--align-${align}`)
      }),
    )

    crossAlignOptions.map((align) =>
      it(`renders the class name for alignVertical ‘${align}’`, () => {
        const { container } = render(<Row alignVertical={align} />)

        const component = container.querySelector(':only-child')

        expect(component).toHaveClass(`ams-row--align-vertical-${align}`)
      }),
    )
  })

  it('passes additional props', () => {
    const { container } = render(<Row aria-hidden="false" data-test="data-test" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })
})
