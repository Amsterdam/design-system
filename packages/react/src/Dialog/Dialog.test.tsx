/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { MouseEvent } from 'react'

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { Dialog } from './Dialog'

describe('Dialog', () => {
  it('renders', () => {
    render(<Dialog heading="Test heading" open />)

    const component = screen.getByRole('dialog')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<Dialog heading="Test heading" />)

    const component = screen.getByRole('dialog', { hidden: true })

    expect(component).toHaveClass('ams-dialog')
  })

  it('renders an extra class name', () => {
    render(<Dialog className="extra" heading="Test heading" />)

    const component = screen.getByRole('dialog', { hidden: true })

    expect(component).toHaveClass('ams-dialog extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDialogElement>()

    render(<Dialog heading="Test heading" ref={ref} />)

    const component = screen.getByRole('dialog', { hidden: true })

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<Dialog aria-hidden="false" data-test="data-test" heading="Test heading" id="id" open />)

    const component = screen.getByRole('dialog')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('is not visible without open', () => {
    render(<Dialog heading="Test heading" />)

    const component = screen.getByRole('dialog', { hidden: true })

    expect(component).toBeInTheDocument()
    expect(component).not.toBeVisible()
  })

  it('renders the heading', () => {
    render(<Dialog heading="Test heading" open />)

    const heading = screen.getByRole('heading', {
      name: 'Test heading',
    })

    expect(heading).toBeInTheDocument()
  })

  it('renders a custom closeButtonLabel', () => {
    render(<Dialog closeButtonLabel="Close" heading="Test heading" open />)

    const closeButton = screen.getByRole('button', { name: 'Close' })

    expect(closeButton).toBeInTheDocument()
  })

  it('closes when the close button is clicked', async () => {
    const user = userEvent.setup()
    const close = vi.fn()
    render(<Dialog heading="Test heading" open />)

    screen.getByRole<HTMLDialogElement>('dialog').close = close
    await user.click(screen.getByRole('button', { name: 'Sluiten' }))

    expect(close).toHaveBeenCalledOnce()
  })

  it('hides its content from assistive technologies when closed', () => {
    render(<Dialog heading="Test heading">Test content</Dialog>)

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Test heading' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Sluiten' })).not.toBeInTheDocument()
  })

  it('renders its children', () => {
    const { getByText } = render(<Dialog heading="Test heading">Test content</Dialog>)

    expect(getByText('Test content')).toBeInTheDocument()
  })

  it('renders the footer', () => {
    render(<Dialog footer={<button>Click Me</button>} heading="Test heading" open />)

    const footer = screen.getByRole('contentinfo')
    const button = screen.getByRole('button', {
      name: 'Click Me',
    })

    expect(footer).toBeInTheDocument()
    expect(button).toBeInTheDocument()
  })

  it('calls close on the closest dialog element', () => {
    const mockClose = vi.fn()
    const event = {
      currentTarget: {
        closest: vi.fn().mockReturnValue({ close: mockClose }),
      },
    } as unknown as MouseEvent<HTMLButtonElement>

    Dialog.close(event)

    expect(event.currentTarget.closest).toHaveBeenCalledWith('dialog')
    expect(mockClose).toHaveBeenCalled()
  })

  it('does not throw without an ancestor dialog element', () => {
    const event = {
      currentTarget: {
        closest: vi.fn().mockReturnValue(null),
      },
    } as unknown as MouseEvent<HTMLButtonElement>

    expect(() => Dialog.close(event)).not.toThrow()
  })

  it('opens the dialog matching the selector', () => {
    const mockShowModal = vi.fn()
    const dialog = document.createElement('dialog')
    dialog.id = 'test-dialog'
    dialog.showModal = mockShowModal
    document.body.appendChild(dialog)

    Dialog.open('#test-dialog')

    expect(mockShowModal).toHaveBeenCalled()
    dialog.remove()
  })

  it('does not throw when the selector matches nothing', () => {
    expect(() => Dialog.open('#nonexistent-dialog')).not.toThrow()
  })

  it('wraps the body in a focusable group for scrolling', () => {
    render(
      <Dialog heading="Test heading" open>
        Long content
      </Dialog>,
    )

    const group = screen.getByRole('group')

    expect(group).toHaveClass('ams-dialog__body')
    expect(group).toHaveAttribute('tabindex', '0')
    expect(group).toHaveTextContent('Long content')
  })

  it('does not render a footer without footer', () => {
    const { container } = render(<Dialog heading="Test heading" />)

    const component = container.querySelector('footer')

    expect(component).not.toBeInTheDocument()
  })

  it('renders a close button', () => {
    render(<Dialog heading="Test heading" open />)

    const closeButton = screen.getByRole('button', { name: 'Sluiten' })

    expect(closeButton).toBeInTheDocument()
  })

  it('sets type ‘button’ on the close button', () => {
    render(<Dialog heading="Test heading" open />)

    const closeButton = screen.getByRole('button', { name: 'Sluiten' })

    expect(closeButton).toHaveAttribute('type', 'button')
  })
})
