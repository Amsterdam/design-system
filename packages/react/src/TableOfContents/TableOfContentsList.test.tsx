/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { TableOfContents } from './TableOfContents'

describe('TableOfContents.List', () => {
  it('renders', () => {
    const { container } = render(<TableOfContents.List />)
    const list = container.querySelector('ul:only-child')

    expect(list).toBeInTheDocument()
  })

  it('renders the design system class name', () => {
    render(<TableOfContents.List />)

    const component = screen.getByRole('list')

    expect(component).toHaveClass('ams-table-of-contents__list')
  })

  it('renders an extra class name', () => {
    render(<TableOfContents.List className="extra" />)

    const component = screen.getByRole('list')

    expect(component).toHaveClass('ams-table-of-contents__list extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLUListElement>()

    render(<TableOfContents.List ref={ref} />)

    const component = screen.getByRole('list')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<TableOfContents.List aria-hidden="false" data-test="data-test" id="id" />)

    const component = screen.getByRole('list')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders its subcomponents', () => {
    const listItems = ['Item 1', 'Item 2', 'Item 3']

    const { container } = render(
      <TableOfContents.List>
        {listItems.map((item) => (
          <TableOfContents.Link key={item} label={`Link ${item}`} />
        ))}
      </TableOfContents.List>,
    )

    const list = screen.getByRole('list')
    const items = container.querySelectorAll('.ams-table-of-contents__item')

    expect(list).toBeInTheDocument()
    expect(items.length).toBe(3)
  })

  it('passes defaultExpanded to its nested lists', () => {
    render(
      <TableOfContents collapsible>
        <TableOfContents.List defaultExpanded>
          <TableOfContents.Link href="#a" label="A">
            <TableOfContents.List>
              <TableOfContents.Link href="#a-1" label="A.1" />
            </TableOfContents.List>
          </TableOfContents.Link>
        </TableOfContents.List>
      </TableOfContents>,
    )

    const button = screen.getByRole('button', { name: 'Verberg submenu van A' })

    expect(button).toHaveAttribute('aria-expanded', 'true')
  })
})
