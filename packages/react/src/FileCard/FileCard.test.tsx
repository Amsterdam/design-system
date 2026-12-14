/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { FileCard } from './FileCard'

const downloadButton = (name: string) => (
  <button type="button">
    Download<span className="ams-visually-hidden"> {name}</span>
  </button>
)

describe('FileCard', () => {
  it('renders', () => {
    const { container } = render(<FileCard name="besluit.pdf" />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<FileCard name="besluit.pdf" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-file-card')
  })

  it('renders an extra class name', () => {
    const { container } = render(<FileCard className="extra" name="besluit.pdf" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-file-card extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()

    const { container } = render(<FileCard name="besluit.pdf" ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<FileCard data-test="data-test" id="id" name="besluit.pdf" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders a custom deleteButtonLabel', () => {
    render(<FileCard deleteButtonLabel="Verwijderen" name="besluit.pdf" onDelete={() => {}} />)

    expect(screen.getByRole('button', { name: 'Verwijderen besluit.pdf' })).toBeInTheDocument()
  })

  it('renders the metadata in Dutch by default', () => {
    render(<FileCard name="besluit.pdf" size={1536000} type="application/pdf" />)

    expect(screen.getByText('(pdf, 1,5 MB)')).toBeInTheDocument()
  })

  it('renders the name', () => {
    render(<FileCard name="besluit.pdf" />)

    expect(screen.getByText('besluit.pdf')).toBeInTheDocument()
  })

  it('renders the name and the metadata in separate div elements', () => {
    render(<FileCard name="besluit.pdf" size={1536000} type="application/pdf" />)

    expect(screen.getByText('besluit.pdf').tagName).toBe('DIV')
    expect(screen.getByText('(pdf, 1,5 MB)').tagName).toBe('DIV')
  })

  it('renders the metadata from a custom formatMetadataText', () => {
    render(
      <FileCard
        formatMetadataText={({ size, type }) => `${type} – ${size} bytes`}
        name="besluit.pdf"
        size={1536000}
        type="application/pdf"
      />,
    )

    expect(screen.getByText('application/pdf – 1536000 bytes')).toBeInTheDocument()
  })

  it('renders no metadata element without type and size', () => {
    const { container } = render(<FileCard name="besluit.pdf" />)

    expect(container.querySelector('.ams-file-card__metadata')).not.toBeInTheDocument()
  })

  it('renders the preview as a decorative image', () => {
    const { container } = render(<FileCard name="pasfoto.png" previewUrl="blob:preview" type="image/png" />)

    const image = container.querySelector('img')

    expect(image).toHaveAttribute('alt', '')
    expect(image).toHaveAttribute('src', 'blob:preview')
    expect(image).toHaveClass('ams-file-card__image')
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('renders the file name in the delete button as visually hidden text', () => {
    render(<FileCard name="besluit.pdf" onDelete={() => {}} />)

    const button = screen.getByRole('button', { name: 'Verwijder besluit.pdf' })

    expect(button).toHaveTextContent('Verwijder besluit.pdf')
    expect(button.querySelector('.ams-visually-hidden')).toHaveTextContent('besluit.pdf')
  })

  it('calls onDelete when the delete button is clicked', async () => {
    const user = userEvent.setup()

    const onDelete = vi.fn()

    render(<FileCard name="besluit.pdf" onDelete={onDelete} />)

    await user.click(screen.getByRole('button'))

    expect(onDelete).toHaveBeenCalledTimes(1)
  })

  it('renders a document icon without previewUrl', () => {
    const { container } = render(<FileCard name="besluit.pdf" type="application/pdf" />)

    expect(container.querySelector('img')).not.toBeInTheDocument()
    expect(container.querySelector('.ams-file-card__preview svg')).toBeInTheDocument()
  })

  it('renders no actions without actions or onDelete', () => {
    render(<FileCard name="besluit.pdf" />)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(document.querySelector('.ams-file-card__actions')).not.toBeInTheDocument()
  })

  it('renders custom actions', () => {
    render(<FileCard actions={downloadButton('besluit.pdf')} name="besluit.pdf" />)

    expect(screen.getByRole('button', { name: 'Download besluit.pdf' })).toBeInTheDocument()
  })

  it('renders custom actions next to the delete button', () => {
    render(<FileCard actions={downloadButton('besluit.pdf')} name="besluit.pdf" onDelete={() => {}} />)

    expect(screen.getByRole('button', { name: 'Download besluit.pdf' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Verwijder besluit.pdf' })).toBeInTheDocument()
  })

  describe('focus after a delete', () => {
    const getList = (
      names: string[],
      {
        keyByIndex = false,
        onDelete = () => {},
        withActions = false,
        withoutDelete,
      }: {
        keyByIndex?: boolean
        onDelete?: (name: string) => void
        withActions?: boolean
        withoutDelete?: string
      } = {},
    ) => (
      <ul>
        {names.map((name, index) => (
          <li key={keyByIndex ? index : name}>
            <FileCard
              actions={withActions ? downloadButton(name) : undefined}
              name={name}
              onDelete={name === withoutDelete ? undefined : () => onDelete(name)}
            />
          </li>
        ))}
      </ul>
    )

    it('moves focus to the next delete button', async () => {
      const user = userEvent.setup()

      const onDelete = vi.fn()
      const { rerender } = render(getList(['eerste.pdf', 'tweede.pdf', 'derde.pdf'], { onDelete }))

      const button = screen.getByRole('button', { name: 'Verwijder tweede.pdf' })

      button.focus()
      await user.click(button)
      rerender(getList(['eerste.pdf', 'derde.pdf'], { onDelete }))

      expect(onDelete).toHaveBeenCalledWith('tweede.pdf')
      expect(screen.getByRole('button', { name: 'Verwijder derde.pdf' })).toHaveFocus()
    })

    it('moves focus to the previous delete button after deleting the last file', async () => {
      const user = userEvent.setup()

      const onDelete = vi.fn()
      const { rerender } = render(getList(['eerste.pdf', 'tweede.pdf', 'derde.pdf'], { onDelete }))

      const button = screen.getByRole('button', { name: 'Verwijder derde.pdf' })

      button.focus()
      await user.click(button)
      rerender(getList(['eerste.pdf', 'tweede.pdf'], { onDelete }))

      expect(onDelete).toHaveBeenCalledWith('derde.pdf')
      expect(screen.getByRole('button', { name: 'Verwijder tweede.pdf' })).toHaveFocus()
    })

    it('keeps focus on the delete button when onDelete keeps the file', async () => {
      const user = userEvent.setup()

      const onDelete = vi.fn()

      render(getList(['eerste.pdf'], { onDelete }))

      const button = screen.getByRole('button', { name: 'Verwijder eerste.pdf' })

      button.focus()
      await user.click(button)

      expect(onDelete).toHaveBeenCalledWith('eerste.pdf')
      expect(button).toHaveFocus()
    })

    it('keeps focus in place when the deleted file was not focused', () => {
      const onDelete = vi.fn()
      const getView = (names: string[]) => (
        <>
          <button type="button">Ergens anders</button>
          {getList(names, { onDelete })}
        </>
      )

      const { rerender } = render(getView(['eerste.pdf', 'tweede.pdf', 'derde.pdf']))

      const otherButton = screen.getByRole('button', { name: 'Ergens anders' })

      otherButton.focus()
      // eslint-disable-next-line testing-library/prefer-user-event
      fireEvent.click(screen.getByRole('button', { name: 'Verwijder tweede.pdf' }))
      rerender(getView(['eerste.pdf', 'derde.pdf']))

      expect(onDelete).toHaveBeenCalledWith('tweede.pdf')
      expect(screen.getByRole('button', { name: 'Ergens anders' })).toHaveFocus()
    })

    it('moves focus to the next delete button with index keys', async () => {
      const user = userEvent.setup()

      const onDelete = vi.fn()
      const { rerender } = render(getList(['eerste.pdf', 'tweede.pdf', 'derde.pdf'], { keyByIndex: true, onDelete }))

      const button = screen.getByRole('button', { name: 'Verwijder tweede.pdf' })

      button.focus()
      await user.click(button)
      rerender(getList(['eerste.pdf', 'derde.pdf'], { keyByIndex: true, onDelete }))

      expect(screen.getByRole('button', { name: 'Verwijder derde.pdf' })).toHaveFocus()
    })

    it('does not move focus when onDelete changes', () => {
      const { rerender } = render(getList(['eerste.pdf', 'tweede.pdf', 'derde.pdf'], { onDelete: vi.fn() }))

      const button = screen.getByRole('button', { name: 'Verwijder tweede.pdf' })

      button.focus()
      rerender(getList(['eerste.pdf', 'tweede.pdf', 'derde.pdf'], { onDelete: vi.fn() }))

      expect(screen.getByRole('button', { name: 'Verwijder tweede.pdf' })).toHaveFocus()
    })

    it('does not move focus when onDelete is removed', () => {
      const { rerender } = render(getList(['eerste.pdf', 'tweede.pdf', 'derde.pdf']))

      const button = screen.getByRole('button', { name: 'Verwijder tweede.pdf' })

      button.focus()
      rerender(getList(['eerste.pdf', 'tweede.pdf', 'derde.pdf'], { withoutDelete: 'tweede.pdf' }))

      expect(button).not.toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Verwijder derde.pdf' })).not.toHaveFocus()
    })

    it('moves focus to the next delete button beside custom actions', async () => {
      const user = userEvent.setup()

      const onDelete = vi.fn()
      const { rerender } = render(getList(['eerste.pdf', 'tweede.pdf', 'derde.pdf'], { onDelete, withActions: true }))

      const button = screen.getByRole('button', { name: 'Verwijder tweede.pdf' })

      button.focus()
      await user.click(button)
      rerender(getList(['eerste.pdf', 'derde.pdf'], { onDelete, withActions: true }))

      expect(screen.getByRole('button', { name: 'Verwijder derde.pdf' })).toHaveFocus()
    })

    it('does not move focus outside a list', async () => {
      const user = userEvent.setup()

      const { rerender } = render(<FileCard name="besluit.pdf" onDelete={() => {}} />)

      const button = screen.getByRole('button', { name: 'Verwijder besluit.pdf' })

      button.focus()
      await user.click(button)
      rerender(<></>)

      expect(document.body).toHaveFocus()
    })
  })
})
