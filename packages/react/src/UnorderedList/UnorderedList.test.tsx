/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { UnorderedList } from './UnorderedList'

describe('UnorderedList', () => {
  it('renders', () => {
    const { container } = render(<UnorderedList />)
    const list = container.querySelector('ul:only-child')

    expect(list).toBeInTheDocument()
  })

  it('renders the design system class name', () => {
    render(<UnorderedList />)

    const component = screen.getByRole('list')

    expect(component).toHaveClass('ams-unordered-list')
  })

  it('renders an extra class name', () => {
    render(<UnorderedList className="extra" />)

    const component = screen.getByRole('list')

    expect(component).toHaveClass('ams-unordered-list extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLUListElement>()

    render(<UnorderedList ref={ref} />)

    const component = screen.getByRole('list')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<UnorderedList aria-hidden="false" data-test="data-test" id="id" />)

    const component = screen.getByRole('list')

    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
    expect(component).toHaveAttribute('aria-hidden', 'false')
  })

  it('renders no markers class name by default', () => {
    render(<UnorderedList />)

    const component = screen.getByRole('list')

    expect(component).not.toHaveClass('ams-unordered-list--no-markers')
  })

  it('renders the class name for color ‘inverse’', () => {
    render(<UnorderedList color="inverse" />)

    const component = screen.getByRole('list')

    expect(component).toHaveClass('ams-unordered-list--inverse')
  })

  it('renders the class name for size ‘small’', () => {
    render(<UnorderedList size="small" />)

    const component = screen.getByRole('list')

    expect(component).toHaveClass('ams-unordered-list--small')
  })

  it('renders the class name when markers is false', () => {
    render(<UnorderedList markers={false} />)

    const component = screen.getByRole('list')

    expect(component).toHaveClass('ams-unordered-list--no-markers')
  })

  it('renders its subcomponents', () => {
    const listItems = ['Item 1', 'Item 2', 'Item 3']

    const { container } = render(
      <UnorderedList>
        {listItems.map((item) => (
          <UnorderedList.Item key={item}>{item}</UnorderedList.Item>
        ))}
      </UnorderedList>,
    )

    const list = screen.getByRole('list')
    const items = container.querySelectorAll('.ams-unordered-list__item')

    expect(list).toBeInTheDocument()
    expect(items.length).toBe(3)
  })
})
