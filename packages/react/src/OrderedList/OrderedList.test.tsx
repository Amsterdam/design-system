/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { OrderedList } from './OrderedList'

describe('OrderedList', () => {
  it('renders', () => {
    const { container } = render(<OrderedList />)

    const list = container.querySelector('ol:only-child')

    expect(list).toBeInTheDocument()
  })

  it('renders the design system class name', () => {
    render(<OrderedList />)

    const component = screen.getByRole('list')

    expect(component).toHaveClass('ams-ordered-list')
  })

  it('renders an extra class name', () => {
    render(<OrderedList className="extra" />)

    const component = screen.getByRole('list')

    expect(component).toHaveClass('ams-ordered-list extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLOListElement>()

    render(<OrderedList ref={ref} />)

    const component = screen.getByRole('list')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<OrderedList aria-hidden="false" data-test="data-test" id="id" />)

    const component = screen.getByRole('list')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders no markers class name by default', () => {
    render(<OrderedList />)

    const component = screen.getByRole('list')

    expect(component).not.toHaveClass('ams-ordered-list--no-markers')
  })

  it('renders the class name when markers is false', () => {
    render(<OrderedList markers={false} />)

    const component = screen.getByRole('list')

    expect(component).toHaveClass('ams-ordered-list--no-markers')
  })

  it('renders the class name for color ‘inverse’', () => {
    render(<OrderedList color="inverse" />)

    const component = screen.getByRole('list')

    expect(component).toHaveClass('ams-ordered-list--inverse')
  })

  it('renders the class name for size ‘small’', () => {
    render(<OrderedList size="small" />)

    const component = screen.getByRole('list')

    expect(component).toHaveClass('ams-ordered-list--small')
  })

  it('renders its subcomponents', () => {
    const listItems = ['Item 1', 'Item 2', 'Item 3']

    const { container } = render(
      <OrderedList>
        {listItems.map((item) => (
          <OrderedList.Item key={item}>{item}</OrderedList.Item>
        ))}
      </OrderedList>,
    )

    const list = screen.getByRole('list')
    const items = container.querySelectorAll('.ams-ordered-list__item')

    expect(list).toBeInTheDocument()
    expect(items.length).toBe(3)
  })
})
