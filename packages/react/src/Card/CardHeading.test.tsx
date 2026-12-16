/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { CardHeading } from './CardHeading'

describe('Card.Heading', () => {
  it('renders', () => {
    render(<CardHeading level={1} />)

    const component = screen.getByRole('heading')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<CardHeading level={2} />)

    const component = screen.getByRole('heading')

    expect(component).toHaveClass('ams-card__heading')
  })

  it('renders an extra class name', () => {
    render(<CardHeading className="extra" level={3} />)

    const component = screen.getByRole('heading')

    expect(component).toHaveClass('ams-card__heading extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLHeadingElement>()

    render(<CardHeading level={4} ref={ref} />)

    const component = screen.getByRole('heading')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<CardHeading aria-hidden={false} data-test="data-test" id="id" level={4} />)

    const component = screen.getByRole('heading')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders the class name for size ‘level-3’ by default', () => {
    render(<CardHeading level={2}>Default size</CardHeading>)

    const component = screen.getByRole('heading')

    expect(component).toHaveClass('ams-heading--3')
  })

  it('renders the class name for size ‘level-1’', () => {
    render(
      <CardHeading level={3} size="level-1">
        Size level 1
      </CardHeading>,
    )

    const component = screen.getByRole('heading')

    expect(component).toHaveClass('ams-heading--1')
  })
})
