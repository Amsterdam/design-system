/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { ModalDialogHeader } from './ModalDialogHeader'

const originalClose = HTMLDialogElement.prototype.close

describe('ModalDialog.Header', () => {
  afterEach(() => {
    HTMLDialogElement.prototype.close = originalClose
  })

  it('renders', () => {
    render(<ModalDialogHeader>Header content</ModalDialogHeader>)

    const component = screen.getByRole('banner')

    expect(component).toBeInTheDocument()
    expect(component).toHaveTextContent('Header content')
  })

  it('renders the design system class name', () => {
    render(<ModalDialogHeader />)

    const component = screen.getByRole('banner')

    expect(component).toHaveClass('ams-modal-dialog__header')
  })

  it('renders an extra class name', () => {
    render(<ModalDialogHeader className="extra" />)

    const component = screen.getByRole('banner')

    expect(component).toHaveClass('ams-modal-dialog__header extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLElement>()

    render(<ModalDialogHeader ref={ref} />)

    expect(ref.current).toBe(screen.getByRole('banner'))
  })

  it('passes additional props', () => {
    render(<ModalDialogHeader data-test="data-test" id="id" />)

    const component = screen.getByRole('banner')

    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  describe('close button', () => {
    it('renders a button element for closeButtonComponent ‘button’', () => {
      render(<ModalDialogHeader closeButtonAccessibleName="Close" closeButtonComponent="button" />)

      const button = screen.getByRole('button', { name: 'Close' })

      expect(button).toHaveClass('ams-modal-dialog__close-button')
      expect(button).toHaveAttribute('type', 'button')
    })

    it('closes the enclosing dialog when clicked for closeButtonComponent ‘button’', async () => {
      const user = userEvent.setup()

      const closeMock = vi.fn()
      HTMLDialogElement.prototype.close = closeMock

      render(
        <dialog open>
          <ModalDialogHeader closeButtonComponent="button" />
        </dialog>,
      )

      await user.click(screen.getByRole('button', { name: 'Sluiten' }))

      expect(closeMock).toHaveBeenCalledOnce()
    })

    it('closes the dialog when a custom button calls onClick without an event', async () => {
      const user = userEvent.setup()

      const closeMock = vi.fn()
      HTMLDialogElement.prototype.close = closeMock
      const CloseButton = ({ onClick }: { readonly onClick: () => void }) => (
        <button onClick={() => onClick()} type="button">
          Close
        </button>
      )

      render(
        <dialog open>
          <ModalDialogHeader closeButtonComponent={CloseButton} />
        </dialog>,
      )

      await user.click(screen.getByRole('button', { name: 'Close' }))

      expect(closeMock).toHaveBeenCalledOnce()
    })

    it('passes only children, className, onClick and type to a custom button', () => {
      const CloseButton = vi.fn(({ children }: { children: string }) => <button>{children}</button>)

      render(
        <ModalDialogHeader
          closeButtonAccessibleName="Close"
          closeButtonComponent={CloseButton}
          closeButtonIcon={<svg />}
          closeButtonSize="heading-5"
        />,
      )

      expect(CloseButton).toHaveBeenCalledOnce()
      expect(CloseButton.mock.calls[0][0]).toEqual({
        children: 'Close',
        className: 'ams-modal-dialog__close-button',
        onClick: expect.any(Function),
        type: 'button',
      })
    })

    it('renders the class name for closeButtonSize ‘heading-2’ by default', () => {
      const { container } = render(<ModalDialogHeader />)

      expect(container.querySelector('.ams-icon')).toHaveClass('ams-icon--heading-2')
    })

    it('renders the design system class names', () => {
      render(<ModalDialogHeader />)

      expect(screen.getByRole('button')).toHaveClass('ams-icon-button ams-modal-dialog__close-button')
    })

    it('renders the class name for a custom closeButtonSize', () => {
      const { container } = render(<ModalDialogHeader closeButtonSize="heading-5" />)

      expect(container.querySelector('.ams-icon')).toHaveClass('ams-icon--heading-5')
    })

    it('comes after the header content', () => {
      render(
        <ModalDialogHeader>
          <h1>Titel</h1>
        </ModalDialogHeader>,
      )

      const header = screen.getByRole('banner')

      expect(header.lastElementChild).toBe(screen.getByRole('button', { name: 'Sluiten' }))
    })

    it('closes the enclosing dialog when clicked', async () => {
      const user = userEvent.setup()

      const closeMock = vi.fn()
      HTMLDialogElement.prototype.close = closeMock

      render(
        <dialog open>
          <ModalDialogHeader />
        </dialog>,
      )

      await user.click(screen.getByRole('button', { name: 'Sluiten' }))

      expect(closeMock).toHaveBeenCalledOnce()
    })

    it('renders a custom closeButtonAccessibleName', () => {
      render(<ModalDialogHeader closeButtonAccessibleName="Close" />)

      expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument()
    })

    it('renders a default accessible name', () => {
      render(<ModalDialogHeader />)

      expect(screen.getByRole('button', { name: 'Sluiten' })).toBeInTheDocument()
    })

    it('renders a custom closeButtonIcon', () => {
      const { container } = render(<ModalDialogHeader closeButtonIcon={<svg className="custom-icon" />} />)

      expect(container.querySelector('.custom-icon')).toBeInTheDocument()
    })

    it('sets type ‘button’', () => {
      render(<ModalDialogHeader />)

      expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
    })
  })
})
