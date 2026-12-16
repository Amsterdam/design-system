/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { SkeletonParagraph } from './SkeletonParagraph'

describe('Skeleton.Paragraph', () => {
  it('renders', () => {
    const { container } = render(<SkeletonParagraph />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<SkeletonParagraph />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-skeleton__paragraph')
  })

  it('renders an extra class name', () => {
    const { container } = render(<SkeletonParagraph className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-skeleton__paragraph extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()

    const { container } = render(<SkeletonParagraph ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<SkeletonParagraph data-test="data-test" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders three lines by default', () => {
    const { container } = render(<SkeletonParagraph />)

    expect(container.querySelectorAll('.ams-skeleton__line')).toHaveLength(3)
  })

  it('renders the number of lines in lines', () => {
    const { container } = render(<SkeletonParagraph lines={5} />)

    expect(container.querySelectorAll('.ams-skeleton__line')).toHaveLength(5)
  })

  it('renders no lines when lines is 0', () => {
    const { container } = render(<SkeletonParagraph lines={0} />)

    expect(container.querySelectorAll('.ams-skeleton__line')).toHaveLength(0)
  })
})
