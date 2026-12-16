/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { ComponentProps } from 'react'

import { render } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { Skeleton } from './Skeleton'

describe('Skeleton', () => {
  it('renders', () => {
    const { container } = render(<Skeleton />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<Skeleton />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-skeleton')
  })

  it('renders an extra class name', () => {
    const { container } = render(<Skeleton className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-skeleton extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()

    const { container } = render(<Skeleton ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<Skeleton data-test="data-test" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('is hidden from assistive technologies', () => {
    const { container } = render(<Skeleton />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'true')
  })

  it('stays hidden from assistive technologies when aria-hidden is false', () => {
    // `aria-hidden` is omitted from the props, so cast to reach the element the way an untyped consumer could.
    const { container } = render(<Skeleton {...({ 'aria-hidden': false } as ComponentProps<'div'>)} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'true')
  })

  it('renders its subcomponents', () => {
    const { container } = render(
      <Skeleton>
        <Skeleton.Image />
        <Skeleton.Heading />
        <Skeleton.Paragraph />
        <Skeleton.List />
        <Skeleton.Table />
      </Skeleton>,
    )

    expect(container.querySelector('.ams-skeleton__image')).toBeInTheDocument()
    expect(container.querySelector('.ams-skeleton__heading')).toBeInTheDocument()
    expect(container.querySelector('.ams-skeleton__paragraph')).toBeInTheDocument()
    expect(container.querySelector('.ams-skeleton__list')).toBeInTheDocument()
    expect(container.querySelector('.ams-skeleton__table')).toBeInTheDocument()
  })
})
