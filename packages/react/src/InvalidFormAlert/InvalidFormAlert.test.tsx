/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen, waitFor } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { InvalidFormAlert } from './InvalidFormAlert'

describe('InvalidFormAlert', () => {
  const testErrors = [
    { id: '#', label: 'Vul een geldige datum in (bijvoorbeeld 6 januari 2030).' },
    { id: '#', label: 'De geldigheidsdatum van uw paspoort moet in de toekomst liggen.' },
  ]

  it('renders', () => {
    const { container } = render(<InvalidFormAlert errors={testErrors} headingLevel={2} />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders nothing without errors', () => {
    const { container } = render(<InvalidFormAlert errors={[]} headingLevel={2} />)

    const component = container.querySelector(':only-child')

    expect(component).not.toBeInTheDocument()
  })

  it('renders the design system class name', () => {
    const { container } = render(<InvalidFormAlert errors={testErrors} headingLevel={2} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-invalid-form-alert')
  })

  it('renders an extra class name', () => {
    const { container } = render(<InvalidFormAlert className="extra" errors={testErrors} headingLevel={2} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-invalid-form-alert extra')
  })

  it('renders a list item and a link for each error', () => {
    render(<InvalidFormAlert errors={testErrors} headingLevel={2} />)

    const listItems = screen.getAllByRole('listitem')
    const links = screen.getAllByRole('link')

    expect(listItems.length).toBe(2)
    expect(links.length).toBe(2)
  })

  it('names each link and sets its href from the error', () => {
    render(<InvalidFormAlert errors={testErrors} headingLevel={2} />)

    const link1 = screen.getByRole('link', { name: testErrors[0].label })
    const link2 = screen.getByRole('link', { name: testErrors[1].label })

    expect(link1).toHaveAttribute('href', testErrors[0].id)
    expect(link2).toHaveAttribute('href', testErrors[1].id)
  })

  it('renders a default heading', () => {
    render(<InvalidFormAlert errors={testErrors} headingLevel={2} />)

    const component = screen.getByRole('heading', { name: 'Verbeter de fouten voor u verder gaat' })

    expect(component).toBeInTheDocument()
  })

  it('renders a custom heading', () => {
    render(<InvalidFormAlert errors={testErrors} heading="Test heading" headingLevel={2} />)

    const component = screen.getByRole('heading', { name: 'Test heading' })

    expect(component).toBeInTheDocument()
  })

  it('renders the heading at the level of headingLevel', () => {
    render(<InvalidFormAlert errors={testErrors} headingLevel={4} />)

    const component = screen.getByRole('heading', { level: 4 })

    expect(component).toBeInTheDocument()
  })

  const docTitle = 'Document title'
  const singleTestError = [{ id: '#', label: 'De geldigheidsdatum van uw paspoort moet in de toekomst liggen.' }]

  describe('document title', () => {
    it('prepends the error count for one error', async () => {
      document.title = docTitle

      render(<InvalidFormAlert errors={singleTestError} headingLevel={2} />)

      await waitFor(() => expect(document.title).toBe(`(1 invoerfout) ${docTitle}`))
    })

    it('prepends the error count for several errors', async () => {
      document.title = docTitle

      render(<InvalidFormAlert errors={testErrors} headingLevel={2} />)

      await waitFor(() => expect(document.title).toBe(`(2 invoerfouten) ${docTitle}`))
    })
  })

  describe('errorCountLabel', () => {
    const label = { plural: 'errors', singular: 'error' }

    it('leaves the document title unchanged without errors', async () => {
      document.title = docTitle

      render(<InvalidFormAlert errors={[]} headingLevel={2} />)

      await waitFor(() => expect(document.title).toBe(docTitle))
    })

    it('prepends a custom count for one error', async () => {
      document.title = docTitle

      render(<InvalidFormAlert errorCountLabel={label} errors={singleTestError} headingLevel={2} />)

      await waitFor(() => expect(document.title).toBe(`(1 error) ${docTitle}`))
    })

    it('prepends a custom count for several errors', async () => {
      document.title = docTitle

      render(<InvalidFormAlert errorCountLabel={label} errors={testErrors} headingLevel={2} />)

      await waitFor(() => expect(document.title).toBe(`(2 errors) ${docTitle}`))
    })
  })

  it('has focus on render', async () => {
    const { container } = render(<InvalidFormAlert errors={testErrors} headingLevel={2} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveFocus()
  })

  it('does not receive focus when focusOnRender is false', async () => {
    const { container } = render(<InvalidFormAlert errors={testErrors} focusOnRender={false} headingLevel={2} />)

    const component = container.querySelector(':only-child')

    expect(component).not.toHaveFocus()
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()

    const { container } = render(<InvalidFormAlert errors={testErrors} headingLevel={2} ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(
      <InvalidFormAlert aria-hidden="false" data-test="data-test" errors={testErrors} headingLevel={2} id="id" />,
    )
    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })
})
