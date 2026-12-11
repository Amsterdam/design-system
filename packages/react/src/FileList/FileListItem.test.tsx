/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { FileListItem } from './FileListItem'

describe('FileList.Item', () => {
  const file = new File(['sample content'], 'sample.txt', { type: 'text/plain' })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders', () => {
    render(<FileListItem file={file} />)

    const component = screen.getByRole('listitem')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<FileListItem file={file} />)

    const component = screen.getByRole('listitem')

    expect(component).toHaveClass('ams-file-list__item')
  })

  it('renders an extra class name', () => {
    render(<FileListItem className="extra" file={file} />)

    const component = screen.getByRole('listitem')

    expect(component).toHaveClass('ams-file-list__item extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLLIElement>()

    render(<FileListItem file={file} ref={ref} />)

    const component = screen.getByRole('listitem')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<FileListItem aria-hidden="false" data-test="data-test" file={file} id="id" />)

    const component = screen.getByRole('listitem')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders the file name and details', () => {
    const { container } = render(<FileListItem file={file} />)

    expect(container.querySelector('.ams-file-list__item-preview')).toBeInTheDocument()
    expect(container.querySelector('.ams-file-list__item-info')).toBeInTheDocument()
    expect(container.querySelector('.ams-file-input__item-details')).toBeInTheDocument()
    expect(screen.getByText('sample.txt')).toBeInTheDocument()
    expect(screen.getByText('(txt, 14 bytes)')).toBeInTheDocument()
  })

  it('renders the file name in the delete button as visually hidden text', () => {
    render(<FileListItem file={file} onDelete={() => {}} />)

    const button = screen.getByRole('button', { name: 'Verwijder sample.txt' })

    expect(button).toHaveTextContent('Verwijder sample.txt')
    expect(button.querySelector('.ams-visually-hidden')).toHaveTextContent('sample.txt')
  })

  it('renders a preview for an image file', () => {
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:test')

    const imageFile = new File(['image content'], 'photo.png', { type: 'image/png' })

    render(<FileListItem file={imageFile} />)

    expect(screen.getByAltText('')).toHaveAttribute('src', 'blob:test')
  })

  it('releases the preview URL when the item unmounts', () => {
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:test')

    const revokeObjectURL = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {})
    const imageFile = new File(['image content'], 'photo.png', { type: 'image/png' })
    const { unmount } = render(<FileListItem file={imageFile} />)

    unmount()

    expect(revokeObjectURL).toHaveBeenCalledWith('blob:test')
  })

  it('replaces the preview URL when the file changes', () => {
    const createObjectURL = vi
      .spyOn(URL, 'createObjectURL')
      .mockReturnValueOnce('blob:first')
      .mockReturnValueOnce('blob:second')

    const revokeObjectURL = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {})
    const firstImageFile = new File(['first image'], 'first.png', { type: 'image/png' })
    const secondImageFile = new File(['second image'], 'second.png', { type: 'image/png' })
    const { rerender } = render(<FileListItem file={firstImageFile} />)

    rerender(<FileListItem file={secondImageFile} />)

    expect(createObjectURL).toHaveBeenCalledTimes(2)
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:first')
    expect(screen.getByAltText('')).toHaveAttribute('src', 'blob:second')
  })

  it('calls onDelete when the delete button is clicked', async () => {
    const user = userEvent.setup()

    const onDelete = vi.fn()

    render(<FileListItem file={file} onDelete={onDelete} />)

    await user.click(screen.getByRole('button'))

    expect(onDelete).toHaveBeenCalledTimes(1)
  })

  it('renders a document icon for a non-image file', () => {
    const createObjectURL = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:test')
    const revokeObjectURL = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {})
    const { container } = render(<FileListItem file={file} />)

    expect(createObjectURL).not.toHaveBeenCalled()
    expect(revokeObjectURL).not.toHaveBeenCalled()
    expect(screen.queryByAltText('')).not.toBeInTheDocument()
    expect(container.querySelector('.ams-file-list__item-preview svg')).toBeInTheDocument()
  })

  it('moves focus to the next delete button when the focused one leaves the list', async () => {
    const user = userEvent.setup()

    const firstFile = new File(['first'], 'first.txt', { type: 'text/plain' })
    const secondFile = new File(['second'], 'second.txt', { type: 'text/plain' })
    const thirdFile = new File(['third'], 'third.txt', { type: 'text/plain' })
    const onDelete = vi.fn()
    const getList = (files: File[]) => (
      <ul>
        {files.map((item) => (
          <FileListItem file={item} key={item.name} onDelete={() => onDelete(item.name)} />
        ))}
      </ul>
    )
    const { rerender } = render(getList([firstFile, secondFile, thirdFile]))

    const button = screen.getByRole('button', { name: 'Verwijder second.txt' })

    button.focus()
    await user.click(button)
    rerender(getList([firstFile, thirdFile]))

    expect(onDelete).toHaveBeenCalledWith('second.txt')
    expect(screen.getByRole('button', { name: 'Verwijder third.txt' })).toHaveFocus()
  })

  it('does not move focus when onDelete is removed', () => {
    const firstFile = new File(['first'], 'first.txt', { type: 'text/plain' })
    const secondFile = new File(['second'], 'second.txt', { type: 'text/plain' })
    const thirdFile = new File(['third'], 'third.txt', { type: 'text/plain' })
    const getList = (withoutDelete = false) => (
      <ul>
        <FileListItem file={firstFile} key={firstFile.name} onDelete={() => {}} />
        <FileListItem file={secondFile} key={secondFile.name} onDelete={withoutDelete ? undefined : () => {}} />
        <FileListItem file={thirdFile} key={thirdFile.name} onDelete={() => {}} />
      </ul>
    )
    const { rerender } = render(getList())

    const button = screen.getByRole('button', { name: 'Verwijder second.txt' })

    button.focus()
    rerender(getList(true))

    expect(button).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Verwijder third.txt' })).not.toHaveFocus()
  })

  it('does not render a delete button without onDelete', () => {
    render(<FileListItem file={file} />)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
