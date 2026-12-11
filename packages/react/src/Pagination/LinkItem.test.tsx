/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { AnchorHTMLAttributes } from 'react'

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { LinkItem } from './LinkItem'

describe('LinkItem', () => {
  const linkTemplate = (page: number) => `#?pagina=${page}`
  const DefaultLink = (props: AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props} />

  it('renders a custom pageAccessibleName', () => {
    render(
      <LinkItem
        currentPage={1}
        linkComponent={DefaultLink}
        linkTemplate={linkTemplate}
        pageAccessibleName="Go to page"
        pageNumber={3}
      />,
    )

    expect(screen.getByRole('link', { name: 'Go to page 3' })).toBeInTheDocument()
  })

  it('renders a custom currentPageAccessibleName', () => {
    render(
      <LinkItem
        currentPage={3}
        currentPageAccessibleName="Page"
        linkComponent={DefaultLink}
        linkTemplate={linkTemplate}
        pageNumber={3}
      />,
    )

    expect(screen.getByRole('link', { name: 'Page 3' })).toBeInTheDocument()
  })

  it('renders a default pageAccessibleName', () => {
    render(<LinkItem currentPage={1} linkComponent={DefaultLink} linkTemplate={linkTemplate} pageNumber={3} />)

    expect(screen.getByRole('link', { name: 'Ga naar pagina 3' })).toBeInTheDocument()
  })

  it('renders a default currentPageAccessibleName', () => {
    render(<LinkItem currentPage={3} linkComponent={DefaultLink} linkTemplate={linkTemplate} pageNumber={3} />)

    expect(screen.getByRole('link', { name: 'Pagina 3' })).toBeInTheDocument()
  })

  it('sets aria-current ‘page’ for the current page', () => {
    render(<LinkItem currentPage={3} linkComponent={DefaultLink} linkTemplate={linkTemplate} pageNumber={3} />)

    expect(screen.getByRole('link')).toHaveAttribute('aria-current', 'page')
  })

  it('omits aria-current for other pages', () => {
    render(<LinkItem currentPage={1} linkComponent={DefaultLink} linkTemplate={linkTemplate} pageNumber={3} />)

    expect(screen.getByRole('link')).not.toHaveAttribute('aria-current')
  })

  it('renders the accessible name prefix as visually hidden text', () => {
    render(<LinkItem currentPage={1} linkComponent={DefaultLink} linkTemplate={linkTemplate} pageNumber={3} />)

    expect(screen.getByText('Ga naar pagina')).toHaveClass('ams-visually-hidden')
  })

  it('renders a custom link component', () => {
    const CustomLink = (props: AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props} data-custom />

    render(<LinkItem currentPage={1} linkComponent={CustomLink} linkTemplate={linkTemplate} pageNumber={3} />)

    expect(screen.getByRole('link')).toHaveAttribute('data-custom')
  })

  it('renders nothing without linkComponent', () => {
    const { container } = render(<LinkItem currentPage={1} linkTemplate={linkTemplate} pageNumber={1} />)

    expect(container).toBeEmptyDOMElement()
  })

  it('renders the href from linkTemplate', () => {
    render(<LinkItem currentPage={1} linkComponent={DefaultLink} linkTemplate={linkTemplate} pageNumber={3} />)

    expect(screen.getByRole('link')).toHaveAttribute('href', '#?pagina=3')
  })

  it('renders the design system class name on the link', () => {
    render(<LinkItem currentPage={1} linkComponent={DefaultLink} linkTemplate={linkTemplate} pageNumber={3} />)

    expect(screen.getByRole('link')).toHaveClass('ams-pagination__link')
  })
})
