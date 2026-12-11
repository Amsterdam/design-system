/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { ariaRoleForTag } from '../common/accessibility'
import { crossAlignOptionsForColumn, mainAlignOptions } from '../common/types'
import { Column, columnGapSizes, columnTags } from './Column'

describe('Column', () => {
  it('renders', () => {
    const { container } = render(<Column />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<Column />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-column')
  })

  it('renders an extra class name', () => {
    const { container } = render(<Column className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-column extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()

    const { container } = render(<Column ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<Column aria-hidden="false" data-test="data-test" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  columnTags.forEach((tag) => {
    it(`renders a ${tag} element for as ‘${tag}’`, () => {
      const { container } = render(<Column aria-label={tag === 'section' ? 'Accessible name' : undefined} as={tag} />)

      const component = tag === 'div' ? container.querySelector(tag) : screen.getByRole(ariaRoleForTag[tag])

      expect(component).toBeInTheDocument()
    })
  })

  columnGapSizes.map((gap) =>
    it(`renders the class name for gap ‘${gap}’`, () => {
      const { container } = render(<Column gap={gap} />)

      const component = container.querySelector(':only-child')

      expect(component).toHaveClass(`ams-column--gap-${gap}`)
    }),
  )

  describe('align and alignHorizontal', () => {
    mainAlignOptions.map((align) =>
      it(`renders the class name for align ‘${align}’`, () => {
        const { container } = render(<Column align={align} />)

        const component = container.querySelector(':only-child')

        expect(component).toHaveClass(`ams-column--align-${align}`)
      }),
    )

    crossAlignOptionsForColumn.map((align) =>
      it(`renders the class name for alignHorizontal ‘${align}’`, () => {
        const { container } = render(<Column alignHorizontal={align} />)

        const component = container.querySelector(':only-child')

        expect(component).toHaveClass(`ams-column--align-horizontal-${align}`)
      }),
    )
  })
})
