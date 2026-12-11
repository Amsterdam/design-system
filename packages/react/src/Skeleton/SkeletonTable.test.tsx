/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { SkeletonTable } from './SkeletonTable'

describe('Skeleton.Table', () => {
  it('renders', () => {
    const { container } = render(<SkeletonTable />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<SkeletonTable />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-skeleton__table')
  })

  it('renders an extra class name', () => {
    const { container } = render(<SkeletonTable className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-skeleton__table extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()

    const { container } = render(<SkeletonTable ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<SkeletonTable data-test="data-test" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders the number of rows and columns in rows and columns', () => {
    const { container } = render(<SkeletonTable columns={4} rows={2} />)

    expect(container.querySelectorAll('.ams-skeleton__table-row')).toHaveLength(2)
    expect(container.querySelectorAll('.ams-skeleton__table-cell')).toHaveLength(8)
  })

  it('renders three rows by default', () => {
    const { container } = render(<SkeletonTable />)

    expect(container.querySelectorAll('.ams-skeleton__table-row')).toHaveLength(3)
  })

  it('renders three columns by default', () => {
    const { container } = render(<SkeletonTable />)

    const [firstRow] = container.querySelectorAll('.ams-skeleton__table-row')

    expect(firstRow.querySelectorAll('.ams-skeleton__table-cell')).toHaveLength(3)
  })
})
