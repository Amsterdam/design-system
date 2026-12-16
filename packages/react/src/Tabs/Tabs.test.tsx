/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { Tabs } from './Tabs'

describe('Tabs', () => {
  it('renders', () => {
    const { container } = render(<Tabs />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<Tabs />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-tabs')
  })

  it('renders an extra class name', () => {
    const { container } = render(<Tabs className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-tabs extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()

    const { container } = render(<Tabs ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<Tabs aria-hidden="false" data-test="data-test" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders its children', () => {
    render(
      <Tabs>
        <Tabs.List>
          <Tabs.Button aria-controls="one">Tab 1</Tabs.Button>
          <Tabs.Button aria-controls="two">Tab 2</Tabs.Button>
        </Tabs.List>
        <Tabs.Panel id="one">Content 1</Tabs.Panel>
        <Tabs.Panel id="two">Content 2</Tabs.Panel>
      </Tabs>,
    )

    expect(screen.getByRole('tablist')).toBeInTheDocument()
    expect(screen.getByRole('tab', { selected: true })).toBeInTheDocument()
    expect(screen.getByRole('tabpanel')).toBeInTheDocument()
  })

  it('selects a tab when it is clicked', async () => {
    const user = userEvent.setup()

    render(
      <Tabs>
        <Tabs.List>
          <Tabs.Button aria-controls="one">Tab 1</Tabs.Button>
          <Tabs.Button aria-controls="two">Tab 2</Tabs.Button>
        </Tabs.List>
        <Tabs.Panel id="one">Content 1</Tabs.Panel>
        <Tabs.Panel id="two">Content 2</Tabs.Panel>
      </Tabs>,
    )

    const tabOne = screen.getByRole('tab', { name: 'Tab 1' })
    const tabTwo = screen.getByRole('tab', { name: 'Tab 2' })

    expect(tabOne).toHaveAttribute('aria-selected', 'true')
    expect(tabOne).toHaveAttribute('tabindex', '0')
    expect(tabTwo).toHaveAttribute('aria-selected', 'false')
    expect(tabTwo).toHaveAttribute('tabindex', '-1')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Content 1')

    await user.click(tabTwo)

    expect(tabOne).toHaveAttribute('aria-selected', 'false')
    expect(tabOne).toHaveAttribute('tabindex', '-1')
    expect(tabTwo).toHaveAttribute('aria-selected', 'true')
    expect(tabTwo).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Content 2')
  })

  it('calls onTabChange with the newly activated tab', async () => {
    const user = userEvent.setup()

    const onTabChange = vi.fn()
    render(
      <Tabs onTabChange={onTabChange}>
        <Tabs.List>
          <Tabs.Button aria-controls="one">Tab 1</Tabs.Button>
        </Tabs.List>
      </Tabs>,
    )

    const button = screen.getByRole('tab', { name: 'Tab 1' })
    await user.click(button)

    expect(onTabChange).toHaveBeenCalledWith('one')
  })

  it('selects activeTab initially', () => {
    render(
      <Tabs activeTab="three">
        <Tabs.List>
          <Tabs.Button aria-controls="one">Tab 1</Tabs.Button>
          <Tabs.Button aria-controls="two">Tab 2</Tabs.Button>
          <Tabs.Button aria-controls="three">Tab 3</Tabs.Button>
          <Tabs.Button aria-controls="four">Tab 4</Tabs.Button>
        </Tabs.List>
        <Tabs.Panel id="one">Content 1</Tabs.Panel>
        <Tabs.Panel id="two">Content 2</Tabs.Panel>
        <Tabs.Panel id="three">Content 3</Tabs.Panel>
        <Tabs.Panel id="four">Content 4</Tabs.Panel>
      </Tabs>,
    )

    const tabOne = screen.getByRole('tab', { name: 'Tab 1' })
    const tabThree = screen.getByRole('tab', { name: 'Tab 3' })

    expect(tabOne).toHaveAttribute('aria-selected', 'false')
    expect(tabOne).toHaveAttribute('tabindex', '-1')
    expect(tabThree).toHaveAttribute('aria-selected', 'true')
    expect(tabThree).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Content 3')
  })

  it('selects the first tab when activeTab does not exist', async () => {
    // Disable console.warn for this test, to prevent it from cluttering the test output
    vi.spyOn(console, 'warn').mockImplementation(() => {})

    render(
      <Tabs activeTab="unknown">
        <Tabs.List>
          <Tabs.Button aria-controls="one">Tab 1</Tabs.Button>
          <Tabs.Button aria-controls="two">Tab 2</Tabs.Button>
          <Tabs.Button aria-controls="three">Tab 3</Tabs.Button>
          <Tabs.Button aria-controls="four">Tab 4</Tabs.Button>
        </Tabs.List>
        <Tabs.Panel id="one">Content 1</Tabs.Panel>
        <Tabs.Panel id="two">Content 2</Tabs.Panel>
        <Tabs.Panel id="three">Content 3</Tabs.Panel>
        <Tabs.Panel id="four">Content 4</Tabs.Panel>
      </Tabs>,
    )

    const firstTab = screen.getByRole('tab', { name: 'Tab 1' })
    const lastTab = screen.getByRole('tab', { name: 'Tab 4' })

    expect(firstTab).toHaveAttribute('aria-selected', 'true')
    expect(firstTab).toHaveAttribute('tabindex', '0')
    expect(lastTab).toHaveAttribute('aria-selected', 'false')
    expect(lastTab).toHaveAttribute('tabindex', '-1')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Content 1')
  })

  it('moves focus between the tab buttons with the arrow keys', async () => {
    const user = userEvent.setup()

    render(
      <Tabs>
        <Tabs.List>
          <Tabs.Button aria-controls="one">Tab 1</Tabs.Button>
          <Tabs.Button aria-controls="two">Tab 2</Tabs.Button>
          <Tabs.Button aria-controls="three">Tab 3</Tabs.Button>
        </Tabs.List>
        <Tabs.Panel id="one" />
        <Tabs.Panel id="two" />
        <Tabs.Panel id="three" />
      </Tabs>,
    )

    const firstButton = screen.getByRole('tab', { name: 'Tab 1' })
    const thirdButton = screen.getByRole('tab', { name: 'Tab 3' })

    await user.click(firstButton)

    expect(firstButton).toHaveFocus()

    // Click the right arrow key twice
    await user.keyboard('{ArrowRight}')
    await user.keyboard('{ArrowRight}')

    expect(thirdButton).toHaveFocus()
    expect(firstButton).not.toHaveFocus()

    await user.keyboard('{ArrowRight}')

    expect(firstButton).toHaveFocus()
  })

  it('warns when activeTab does not exist', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    warn.mockClear()

    render(
      <Tabs activeTab="unknown">
        <Tabs.List>
          <Tabs.Button aria-controls="one">Tab 1</Tabs.Button>
          <Tabs.Button aria-controls="two">Tab 2</Tabs.Button>
        </Tabs.List>
        <Tabs.Panel id="one">Content 1</Tabs.Panel>
        <Tabs.Panel id="two">Content 2</Tabs.Panel>
      </Tabs>,
    )

    expect(warn).toHaveBeenCalledWith('The active tab "unknown" does not exist. Falling back to the first tab.')

    warn.mockRestore()
  })

  it('does not warn when activeTab exists', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    warn.mockClear()

    render(
      <Tabs activeTab="two">
        <Tabs.List>
          <Tabs.Button aria-controls="one">Tab 1</Tabs.Button>
          <Tabs.Button aria-controls="two">Tab 2</Tabs.Button>
        </Tabs.List>
        <Tabs.Panel id="one">Content 1</Tabs.Panel>
        <Tabs.Panel id="two">Content 2</Tabs.Panel>
      </Tabs>,
    )

    expect(warn).not.toHaveBeenCalled()

    warn.mockRestore()
  })

  it('selects the only tab when Tabs.List has a single tab', () => {
    render(
      <Tabs>
        <Tabs.List>
          <Tabs.Button aria-controls="one">Tab 1</Tabs.Button>
        </Tabs.List>
        <Tabs.Panel id="one">Content 1</Tabs.Panel>
      </Tabs>,
    )

    const tab = screen.getByRole('tab', { name: 'Tab 1' })

    expect(tab).toHaveAttribute('aria-selected', 'true')
    expect(tab).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Content 1')
  })

  it('does not throw for an empty Tabs.List', () => {
    render(
      <Tabs>
        <Tabs.List />
        <Tabs.Panel id="one">Content 1</Tabs.Panel>
      </Tabs>,
    )

    expect(screen.getByRole('tablist')).toBeInTheDocument()
  })

  it('does not throw for non-button children in Tabs.List', () => {
    const { container } = render(
      <Tabs>
        <Tabs.List>text content</Tabs.List>
        <Tabs.Panel id="one">Content</Tabs.Panel>
      </Tabs>,
    )

    const component = container.querySelector('.ams-tabs')

    expect(component).toBeInTheDocument()
  })

  it('does not throw for a Tabs.Button outside Tabs', async () => {
    const user = userEvent.setup()

    render(<Tabs.Button aria-controls="test">Tab</Tabs.Button>)

    const button = screen.getByRole('tab')

    await expect(user.click(button)).resolves.toBeUndefined()
  })
})
