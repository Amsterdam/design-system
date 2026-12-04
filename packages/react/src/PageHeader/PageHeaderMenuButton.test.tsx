/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { PlusIcon } from '@amsterdam/design-system-react-icons'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, useId, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { Menu } from '../Menu/Menu'
import { PageHeader } from './PageHeader'
import { PageHeaderMenuButton } from './PageHeaderMenuButton'

import './matchMedia.mock'

describe('PageHeaderMenuButton', () => {
  it('renders a button inside a list item', () => {
    render(<PageHeaderMenuButton />)

    const item = screen.getByRole('listitem', { hidden: true })
    const button = screen.getByRole('button', { hidden: true })

    expect(item).toContainElement(button)
    expect(item).toHaveAttribute('hidden')
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByText('Menu')).toBeInTheDocument()
  })

  it('renders design system BEM class names', () => {
    render(<PageHeaderMenuButton />)

    expect(screen.getByRole('listitem', { hidden: true })).toHaveClass('ams-page-header__mega-menu-button-item')
    expect(screen.getByRole('button', { hidden: true })).toHaveClass('ams-page-header__mega-menu-button')
  })

  it('renders an extra class name on the button', () => {
    render(<PageHeaderMenuButton className="extra" />)

    expect(screen.getByRole('button', { hidden: true })).toHaveClass('ams-page-header__mega-menu-button extra')
  })

  it('supports ForwardRef in React', () => {
    const ref = createRef<HTMLButtonElement>()

    render(<PageHeaderMenuButton ref={ref} />)

    expect(ref.current).toBe(screen.getByRole('button', { hidden: true }))
  })

  it('passes additional button props', () => {
    render(<PageHeaderMenuButton aria-controls="navigation" disabled id="menu-button" type="submit" />)

    const button = screen.getByRole('button', { hidden: true })

    expect(button).toHaveAttribute('aria-controls', 'navigation')
    expect(button).toHaveAttribute('id', 'menu-button')
    expect(button).toHaveAttribute('type', 'submit')
    expect(button).toBeDisabled()
  })

  it('hides the button on wide windows when requested', () => {
    const { rerender } = render(<PageHeaderMenuButton hideOnWideWindow />)

    expect(screen.getByRole('listitem', { hidden: true })).toHaveClass(
      'ams-page-header__mega-menu-button-item--hide-on-wide-window',
    )

    rerender(<PageHeaderMenuButton />)

    expect(screen.getByRole('listitem', { hidden: true })).not.toHaveClass(
      'ams-page-header__mega-menu-button-item--hide-on-wide-window',
    )
  })

  it('accepts custom visible and screen reader text', () => {
    const { rerender } = render(
      <PageHeaderMenuButton aria-expanded={false} textForHide="Hide navigation" textForShow="Show navigation">
        Navigation
      </PageHeaderMenuButton>,
    )

    expect(screen.getByText('Navigation')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByRole('button', { hidden: true, name: 'Show navigation' })).toBeInTheDocument()

    rerender(
      <PageHeaderMenuButton aria-expanded textForHide="Hide navigation" textForShow="Show navigation">
        Navigation
      </PageHeaderMenuButton>,
    )

    expect(screen.getByRole('button', { hidden: true, name: 'Hide navigation' })).toBeInTheDocument()
  })

  it.each([true, 'true'] as const)('derives the open icon and action text from aria-expanded=%s', (expanded) => {
    render(<PageHeaderMenuButton aria-expanded={expanded} />)

    const button = screen.getByRole('button', { hidden: true, name: 'Verberg navigatiemenu' })
    const icon = button.querySelector('svg')

    expect(icon).toHaveClass('ams-page-header__menu-icon ams-page-header__menu-icon--open')
    expect(icon).toHaveAttribute('aria-hidden', 'true')
    expect(icon).toHaveAttribute('focusable', 'false')
  })

  it.each([false, 'false'] as const)('derives the closed icon and action text from aria-expanded=%s', (expanded) => {
    render(<PageHeaderMenuButton aria-expanded={expanded} />)

    const button = screen.getByRole('button', { hidden: true, name: 'Laat navigatiemenu zien' })
    const icon = button.querySelector('svg')

    expect(icon).toHaveClass('ams-page-header__menu-icon')
    expect(icon).not.toHaveClass('ams-page-header__menu-icon--open')
  })

  it('accepts a custom icon', () => {
    render(<PageHeaderMenuButton icon={<PlusIcon className="custom-icon" />} />)

    const icon = screen.getByRole('button', { hidden: true }).querySelector('svg')

    expect(icon).toHaveClass('custom-icon')
  })

  it('calls onClick without keeping its own state', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(<PageHeaderMenuButton aria-expanded={false} onClick={onClick} />)

    const button = screen.getByRole('button', { hidden: true })
    await user.click(button)

    expect(onClick).toHaveBeenCalledOnce()
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(button).toHaveTextContent('Laat navigatiemenu zien')
  })

  it('controls a single external Menu through parent state', async () => {
    const Example = () => {
      const [open, setOpen] = useState(false)
      const menuId = useId()

      return (
        <>
          <PageHeader
            menuItems={
              <PageHeader.MenuButton
                aria-controls={menuId}
                aria-expanded={open}
                hideOnWideWindow
                onClick={() => setOpen((value) => !value)}
              />
            }
            navigationLabel="Menu"
          />
          <Menu id={menuId} inWideWindow open={open} />
        </>
      )
    }
    const user = userEvent.setup()

    render(<Example />)

    const button = screen.getByRole('button', { hidden: true })
    const menu = screen.getByRole('navigation', { name: 'Hoofdmenu' })

    expect(screen.getAllByRole('button', { hidden: true })).toHaveLength(1)
    expect(button).toHaveAttribute('aria-controls', menu.id)
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(menu).not.toHaveClass('ams-menu--open')

    await user.click(button)

    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(button).toHaveTextContent('Verberg navigatiemenu')
    expect(menu).toHaveClass('ams-menu--open')

    await user.click(button)

    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(menu).not.toHaveClass('ams-menu--open')
  })
})
