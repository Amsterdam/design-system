/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { AnchorHTMLAttributes } from 'react'

import { PlusIcon } from '@amsterdam/design-system-react-icons'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { PageHeader } from './PageHeader'

import './matchMedia.mock'

describe('PageHeader', () => {
  it('renders', () => {
    render(<PageHeader />)

    const component = screen.getByRole('banner')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<PageHeader />)

    const component = screen.getByRole('banner')

    expect(component).toHaveClass('ams-page-header')
  })

  it('renders an extra class name', () => {
    render(<PageHeader className="extra" />)

    const component = screen.getByRole('banner')

    expect(component).toHaveClass('ams-page-header extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLElement>()

    render(<PageHeader ref={ref} />)

    const component = screen.getByRole('banner')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<PageHeader aria-hidden="false" data-test="data-test" id="id" />)

    const component = screen.getByRole('banner')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders the logo container class name when brandName is set', () => {
    const { container } = render(<PageHeader brandName="Application name" />)

    const logoContainer = container.querySelector('.ams-page-header__logo-container')

    expect(logoContainer).toBeInTheDocument()
  })

  it('renders the class name when noMenuButtonOnWideWindow', () => {
    render(<PageHeader noMenuButtonOnWideWindow>Test</PageHeader>)

    const component = screen.getByRole('listitem', { hidden: true })

    expect(component).toHaveClass('ams-page-header__mega-menu-button-item--hide-on-wide-window')
  })

  it('toggles the mega menu when the menu button is clicked', async () => {
    const user = userEvent.setup()

    const { container } = render(<PageHeader>Test</PageHeader>)

    const closedMegaMenu = container.querySelector('.ams-page-header__mega-menu--closed')

    expect(closedMegaMenu).toBeInTheDocument()

    const menuButton = screen.getByRole('button', { hidden: true, name: 'Laat navigatiemenu zien' })

    await user.click(menuButton)

    const openMegaMenu = container.querySelector('.ams-page-header__mega-menu')

    expect(openMegaMenu).toBeInTheDocument()
    expect(openMegaMenu).not.toHaveClass('ams-page-header__mega-menu--closed')
  })

  it('renders a custom logoLinkTitle', () => {
    render(<PageHeader logoLinkTitle="Go to homepage" />)

    const logoLinkTitle = screen.getByRole('link', { name: 'Gemeente Amsterdam logo Go to homepage' })

    expect(logoLinkTitle).toBeInTheDocument()
  })

  it('renders a custom logoAccessibleName', () => {
    render(<PageHeader logoAccessibleName="Custom accessible name" />)

    const logoLinkTitle = screen.getByRole('link', { name: 'Custom accessible name Ga naar de homepage' })

    expect(logoLinkTitle).toBeInTheDocument()
  })

  it('renders brandName', () => {
    render(<PageHeader brandName="Application name" />)

    const brandName = screen.getByText('Application name')

    expect(brandName).toBeInTheDocument()
  })

  it('renders a custom menuButtonText', () => {
    render(<PageHeader menuButtonText="Custom button text">Test</PageHeader>)

    const component = screen.getAllByText('Custom button text')

    expect(component[0]).toBeInTheDocument()
  })

  it('renders a custom logoLinkTitle as visually hidden text', () => {
    render(<PageHeader logoLinkTitle="Go to homepage" />)

    const component = screen.getByText('Go to homepage')

    expect(component).toHaveClass('ams-visually-hidden')
  })

  it('renders the logo link', () => {
    render(<PageHeader />)

    const component = screen.getByRole('link')

    expect(component).toHaveClass('ams-page-header__logo-link')
  })

  it('renders the logo for logoBrand', () => {
    const { container } = render(<PageHeader logoBrand="ggd-amsterdam" />)

    const component = container.querySelector('.ams-logo__text-secondary')

    expect(component).toBeInTheDocument()
  })

  it('renders the navigation', () => {
    render(<PageHeader>Test</PageHeader>)

    const component = screen.getByRole('navigation')

    expect(component).toHaveClass('ams-page-header__navigation')
  })

  it('renders a custom menuButtonTextForShow and menuButtonTextForHide', async () => {
    const user = userEvent.setup()

    render(
      <PageHeader menuButtonTextForHide="Custom hide text" menuButtonTextForShow="Custom show text">
        Test
      </PageHeader>,
    )

    const menuButton = screen.getByRole('button', { hidden: true })

    expect(menuButton).toHaveTextContent('Custom show text')

    await user.click(menuButton)

    expect(menuButton).toHaveTextContent('Custom hide text')
  })

  it('labels the navigation with a default navigationLabel', () => {
    render(<PageHeader>Test</PageHeader>)

    const component = screen.getByRole('navigation', { name: 'Hoofdmenu' })

    expect(component).toBeInTheDocument()
  })

  it('labels the navigation with a custom navigationLabel', () => {
    render(<PageHeader navigationLabel="Custom Navigation">Test</PageHeader>)

    const component = screen.getByRole('navigation', { name: 'Custom Navigation' })

    expect(component).toBeInTheDocument()
  })

  it('renders a menu for menuItems', () => {
    render(<PageHeader menuItems={<PageHeader.MenuLink>Menu Item</PageHeader.MenuLink>} />)

    const component = screen.getByRole('list')

    expect(component).toHaveClass('ams-page-header__menu')
  })

  it('renders each of menuItems', () => {
    render(
      <PageHeader
        menuItems={[
          <PageHeader.MenuLink href="/" key={1}>
            Menu Item 1
          </PageHeader.MenuLink>,
          <PageHeader.MenuLink href="/" key={2}>
            Menu Item 2
          </PageHeader.MenuLink>,
        ]}
      />,
    )

    const item1 = screen.getByRole('link', { name: 'Menu Item 1' })
    const item2 = screen.getByRole('link', { name: 'Menu Item 2' })

    expect(item1).toBeInTheDocument()
    expect(item2).toBeInTheDocument()
  })

  it('renders a menu button when it has children', () => {
    render(<PageHeader>Test</PageHeader>)

    const component = screen.getByRole('button', { hidden: true, name: 'Laat navigatiemenu zien' })

    expect(component).toHaveClass('ams-page-header__mega-menu-button')
  })

  it('links each menu button to its own mega menu', () => {
    const { container } = render(
      <>
        <PageHeader>Menu one</PageHeader>
        <PageHeader>Menu two</PageHeader>
      </>,
    )

    const megaMenus = container.querySelectorAll('.ams-page-header__mega-menu')
    const menuButtons = container.querySelectorAll('.ams-page-header__mega-menu-button')

    expect(megaMenus).toHaveLength(2)
    expect(megaMenus[0].id).toBeTruthy()
    expect(megaMenus[0].id).not.toBe(megaMenus[1].id)
    expect(menuButtons[0]).toHaveAttribute('aria-controls', megaMenus[0].id)
    expect(menuButtons[1]).toHaveAttribute('aria-controls', megaMenus[1].id)
  })

  it('renders the default logoLinkTitle as visually hidden text', () => {
    render(<PageHeader />)

    const component = screen.getByText('Ga naar de homepage')

    expect(component).toHaveClass('ams-visually-hidden')
  })

  it('renders the default logoLinkTitle with brandName as visually hidden text', () => {
    render(<PageHeader brandName="Application name" />)

    const component = screen.getByText('Ga naar de homepage van Application name')

    expect(component).toHaveClass('ams-visually-hidden')
  })

  it('renders navigationLabel as visually hidden text', () => {
    render(<PageHeader>Test</PageHeader>)

    const component = screen.getByText('Hoofdmenu')

    expect(component).toHaveClass('ams-visually-hidden')
  })

  it('renders menuButtonTextForShow as visually hidden text', () => {
    render(<PageHeader>Test</PageHeader>)

    const component = screen.getByText('Laat navigatiemenu zien')

    expect(component).toHaveClass('ams-visually-hidden')
  })

  it('renders menuButtonTextForHide as visually hidden text when defaultOpen', () => {
    render(<PageHeader defaultOpen>Test</PageHeader>)

    const component = screen.getByText('Verberg navigatiemenu')

    expect(component).toHaveClass('ams-visually-hidden')
  })

  it('switches the hidden menu button text when the menu opens and closes', async () => {
    const user = userEvent.setup()

    render(<PageHeader>Test</PageHeader>)

    const menuButton = screen.getByRole('button', { hidden: true })

    expect(menuButton).toHaveTextContent('Laat navigatiemenu zien')

    await user.click(menuButton)

    expect(menuButton).toHaveTextContent('Verberg navigatiemenu')

    await user.click(menuButton)

    expect(menuButton).toHaveTextContent('Laat navigatiemenu zien')
  })

  it('renders a custom logoLinkComponent', () => {
    const CustomLink = (props: AnchorHTMLAttributes<HTMLAnchorElement>) => <a data-test {...props} />

    render(<PageHeader logoLinkComponent={CustomLink} />)

    const customLink = screen.getByRole('link', { name: 'Gemeente Amsterdam logo Ga naar de homepage' })

    expect(customLink).toHaveAttribute('data-test')
  })

  it('ignores defaultOpen on a wide window without a menu button', () => {
    const originalMatchMedia = window.matchMedia
    window.matchMedia = vi.fn().mockReturnValue({
      addEventListener: vi.fn(),
      matches: true, // wide window
      removeEventListener: vi.fn(),
    } as unknown as MediaQueryList)

    try {
      const { container } = render(
        <PageHeader defaultOpen noMenuButtonOnWideWindow>
          Test
        </PageHeader>,
      )

      // There is no menu button on a wide window, so the menu must not start open.
      expect(container.querySelector('.ams-page-header__mega-menu')).toHaveClass('ams-page-header__mega-menu--closed')
    } finally {
      window.matchMedia = originalMatchMedia
    }
  })

  describe('when controlled', () => {
    it('follows changes to open', () => {
      const { container, rerender } = render(<PageHeader open={false}>Test</PageHeader>)

      expect(container.querySelector('.ams-page-header__mega-menu')).toHaveClass('ams-page-header__mega-menu--closed')

      rerender(<PageHeader open>Test</PageHeader>)

      expect(container.querySelector('.ams-page-header__mega-menu')).not.toHaveClass(
        'ams-page-header__mega-menu--closed',
      )
    })

    it('ignores defaultOpen', () => {
      const { container } = render(
        <PageHeader defaultOpen open={false}>
          Test
        </PageHeader>,
      )

      expect(container.querySelector('.ams-page-header__mega-menu')).toHaveClass('ams-page-header__mega-menu--closed')
    })

    it('opens the mega menu when open', () => {
      const { container } = render(<PageHeader open>Test</PageHeader>)

      expect(container.querySelector('.ams-page-header__mega-menu')).not.toHaveClass(
        'ams-page-header__mega-menu--closed',
      )
      expect(screen.getByRole('button', { hidden: true })).toHaveAttribute('aria-expanded', 'true')
    })

    it('closes the mega menu when open is false', () => {
      const { container } = render(<PageHeader open={false}>Test</PageHeader>)

      expect(container.querySelector('.ams-page-header__mega-menu')).toHaveClass('ams-page-header__mega-menu--closed')
    })

    it('does not toggle itself', async () => {
      const user = userEvent.setup()

      const { container } = render(<PageHeader open={false}>Test</PageHeader>)

      const menuButton = screen.getByRole('button', { hidden: true, name: 'Laat navigatiemenu zien' })

      await user.click(menuButton)

      expect(container.querySelector('.ams-page-header__mega-menu')).toHaveClass('ams-page-header__mega-menu--closed')
    })

    it('calls onOpenChange with the next state and does not change itself', async () => {
      const onOpenChange = vi.fn()
      const user = userEvent.setup()

      const { container } = render(
        <PageHeader onOpenChange={onOpenChange} open={false}>
          Test
        </PageHeader>,
      )

      await user.click(screen.getByRole('button', { hidden: true, name: 'Laat navigatiemenu zien' }))

      expect(onOpenChange).toHaveBeenCalledTimes(1)
      expect(onOpenChange).toHaveBeenCalledWith(true)
      expect(container.querySelector('.ams-page-header__mega-menu')).toHaveClass('ams-page-header__mega-menu--closed')
    })

    it('calls onOpenChange and does not change itself when the window becomes wide', () => {
      let changeListener: (() => void) | undefined
      const mediaQueryList = {
        addEventListener: vi.fn((_event: string, listener: () => void) => {
          changeListener = listener
        }),
        matches: false,
        removeEventListener: vi.fn(),
      }

      const originalMatchMedia = window.matchMedia
      window.matchMedia = vi.fn().mockReturnValue(mediaQueryList as unknown as MediaQueryList)

      try {
        const onOpenChange = vi.fn()
        const { container } = render(
          <PageHeader noMenuButtonOnWideWindow onOpenChange={onOpenChange} open>
            Test
          </PageHeader>,
        )

        // Cross the 'wide' breakpoint so the button hides while the parent still controls `open` as true.
        mediaQueryList.matches = true
        act(() => {
          changeListener?.()
        })

        // The component requests a close via the callback but leaves the visual state to the parent.
        expect(onOpenChange).toHaveBeenCalledWith(false)
        expect(container.querySelector('.ams-page-header__mega-menu')).not.toHaveClass(
          'ams-page-header__mega-menu--closed',
        )
      } finally {
        window.matchMedia = originalMatchMedia
      }
    })
  })

  describe('switch between controlled and uncontrolled', () => {
    it('warns when switching from uncontrolled to controlled', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})

      const { rerender } = render(<PageHeader>Test</PageHeader>)

      rerender(<PageHeader open>Test</PageHeader>)

      expect(warn).toHaveBeenCalledWith(expect.stringContaining('uncontrolled to controlled'))

      warn.mockRestore()
    })

    it('warns when switching from controlled to uncontrolled', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})

      const { rerender } = render(<PageHeader open>Test</PageHeader>)

      rerender(<PageHeader>Test</PageHeader>)

      expect(warn).toHaveBeenCalledWith(expect.stringContaining('controlled to uncontrolled'))

      warn.mockRestore()
    })
  })

  it('calls onOpenChange with the new state when the menu button is clicked', async () => {
    const onOpenChange = vi.fn()
    const user = userEvent.setup()

    const { container } = render(<PageHeader onOpenChange={onOpenChange}>Test</PageHeader>)

    const menuButton = screen.getByRole('button', { hidden: true, name: 'Laat navigatiemenu zien' })

    await user.click(menuButton)

    expect(onOpenChange).toHaveBeenCalledTimes(1)
    expect(onOpenChange).toHaveBeenCalledWith(true)
    expect(container.querySelector('.ams-page-header__mega-menu')).not.toHaveClass('ams-page-header__mega-menu--closed')

    await user.click(menuButton)

    expect(onOpenChange).toHaveBeenLastCalledWith(false)
  })

  it('opens the mega menu on mount when defaultOpen', () => {
    const { container } = render(<PageHeader defaultOpen>Test</PageHeader>)

    expect(container.querySelector('.ams-page-header__mega-menu')).not.toHaveClass('ams-page-header__mega-menu--closed')
  })

  it('calls onOpenChange when a wide window closes the open mega menu', async () => {
    let changeListener: (() => void) | undefined
    const mediaQueryList = {
      addEventListener: vi.fn((_event: string, listener: () => void) => {
        changeListener = listener
      }),
      matches: false,
      removeEventListener: vi.fn(),
    }

    const originalMatchMedia = window.matchMedia
    window.matchMedia = vi.fn().mockReturnValue(mediaQueryList as unknown as MediaQueryList)

    try {
      const onOpenChange = vi.fn()
      const user = userEvent.setup()
      render(
        <PageHeader noMenuButtonOnWideWindow onOpenChange={onOpenChange}>
          Test
        </PageHeader>,
      )

      const menuButton = screen.getByRole('button', { hidden: true, name: 'Laat navigatiemenu zien' })
      await user.click(menuButton)

      expect(onOpenChange).toHaveBeenLastCalledWith(true)

      // Simulate the viewport crossing the 'wide' breakpoint: the button hides and the menu force-closes.
      mediaQueryList.matches = true
      act(() => {
        changeListener?.()
      })

      expect(onOpenChange).toHaveBeenLastCalledWith(false)
    } finally {
      window.matchMedia = originalMatchMedia
    }
  })

  it('renders an icon in the menu button', () => {
    const { container } = render(<PageHeader>Test</PageHeader>)

    const component = container.querySelector('.ams-page-header__menu-icon')

    expect(component).toBeInTheDocument()
  })

  it('renders a custom menuButtonIcon', () => {
    render(<PageHeader menuButtonIcon={<PlusIcon aria-label="plus-icon" className="test-class" />}>Test</PageHeader>)

    const icon = screen.getByLabelText('plus-icon')

    expect(icon).toHaveClass('test-class')
  })

  it('closes the mega menu when the window becomes wide', async () => {
    let changeListener: (() => void) | undefined
    const mediaQueryList = {
      addEventListener: vi.fn((_event: string, listener: () => void) => {
        changeListener = listener
      }),
      matches: false,
      removeEventListener: vi.fn(),
    }

    const originalMatchMedia = window.matchMedia
    window.matchMedia = vi.fn().mockReturnValue(mediaQueryList as unknown as MediaQueryList)

    try {
      const user = userEvent.setup()
      const { container } = render(<PageHeader noMenuButtonOnWideWindow>Test</PageHeader>)

      const menuButton = screen.getByRole('button', { hidden: true, name: 'Laat navigatiemenu zien' })
      await user.click(menuButton)

      expect(container.querySelector('.ams-page-header__mega-menu')).not.toHaveClass(
        'ams-page-header__mega-menu--closed',
      )

      // Simulate the viewport crossing the 'wide' breakpoint
      mediaQueryList.matches = true
      act(() => {
        changeListener?.()
      })

      expect(container.querySelector('.ams-page-header__mega-menu')).toHaveClass('ams-page-header__mega-menu--closed')
    } finally {
      window.matchMedia = originalMatchMedia
    }
  })

  it('keeps the mega menu closed when the menu button reappears', async () => {
    let changeListener: (() => void) | undefined
    const mediaQueryList = {
      addEventListener: vi.fn((_event: string, listener: () => void) => {
        changeListener = listener
      }),
      matches: false,
      removeEventListener: vi.fn(),
    }

    const originalMatchMedia = window.matchMedia
    window.matchMedia = vi.fn().mockReturnValue(mediaQueryList as unknown as MediaQueryList)

    try {
      const user = userEvent.setup()
      const { container } = render(<PageHeader noMenuButtonOnWideWindow>Test</PageHeader>)

      const menuButton = screen.getByRole('button', { hidden: true, name: 'Laat navigatiemenu zien' })
      await user.click(menuButton)

      // Cross the 'wide' breakpoint: the button is hidden and the menu closes
      mediaQueryList.matches = true
      act(() => {
        changeListener?.()
      })

      expect(container.querySelector('.ams-page-header__mega-menu')).toHaveClass('ams-page-header__mega-menu--closed')

      // Cross back below the breakpoint: the menu must stay closed, not reopen on its own
      mediaQueryList.matches = false
      act(() => {
        changeListener?.()
      })

      expect(container.querySelector('.ams-page-header__mega-menu')).toHaveClass('ams-page-header__mega-menu--closed')
    } finally {
      window.matchMedia = originalMatchMedia
    }
  })

  it('renders brandNameShort', () => {
    render(<PageHeader brandName="Application name" brandNameShort="App" />)

    const component = screen.getByText('App')

    expect(component).toBeInTheDocument()
    expect(component).toHaveClass('ams-page-header__brand-name-short')
  })

  it('sets the href of the logo link from logoLink', () => {
    render(<PageHeader logoLink="/home" />)

    const logoLink = screen.getByRole('link')

    expect(logoLink).toHaveAttribute('href', '/home')
  })
})
