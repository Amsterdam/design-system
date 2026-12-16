/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { TabsButton } from './TabsButton'
import { TabsList } from './TabsList'

describe('Tabs.List', () => {
  it('renders', () => {
    render(<TabsList />)

    const component = screen.getByRole('tablist')

    expect(component).toBeInTheDocument()
  })

  it('renders the design system class name', () => {
    render(<TabsList />)

    const component = screen.getByRole('tablist')

    expect(component).toHaveClass('ams-tabs__list')
  })

  it('renders an extra class name', () => {
    render(<TabsList className="extra" />)

    const component = screen.getByRole('tablist')

    expect(component).toHaveClass('ams-tabs__list extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()

    render(<TabsList ref={ref} />)

    const component = screen.getByRole('tablist')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<TabsList aria-controls="one" data-test="data-test" id="id" />)

    const component = screen.getByRole('tablist')

    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
    expect(component).toHaveAttribute('aria-controls', 'one')
  })

  it('moves focus to the next tab button with ArrowRight', async () => {
    const user = userEvent.setup()

    render(
      <TabsList>
        <TabsButton aria-controls="one">Tab 1</TabsButton>
        <TabsButton aria-controls="two">Tab 2</TabsButton>
        <TabsButton aria-controls="three">Tab 3</TabsButton>
      </TabsList>,
    )

    await user.click(screen.getByRole('tab', { name: 'Tab 1' }))
    await user.keyboard('{ArrowRight}')

    expect(screen.getByRole('tab', { name: 'Tab 2' })).toHaveFocus()
  })

  it('moves focus to the previous tab button with ArrowLeft', async () => {
    const user = userEvent.setup()

    render(
      <TabsList>
        <TabsButton aria-controls="one">Tab 1</TabsButton>
        <TabsButton aria-controls="two">Tab 2</TabsButton>
        <TabsButton aria-controls="three">Tab 3</TabsButton>
      </TabsList>,
    )

    await user.click(screen.getByRole('tab', { name: 'Tab 3' }))
    await user.keyboard('{ArrowLeft}')

    expect(screen.getByRole('tab', { name: 'Tab 2' })).toHaveFocus()
  })

  it('moves focus from the last to the first tab button with ArrowRight', async () => {
    const user = userEvent.setup()

    render(
      <TabsList>
        <TabsButton aria-controls="one">Tab 1</TabsButton>
        <TabsButton aria-controls="two">Tab 2</TabsButton>
        <TabsButton aria-controls="three">Tab 3</TabsButton>
      </TabsList>,
    )

    await user.click(screen.getByRole('tab', { name: 'Tab 3' }))
    await user.keyboard('{ArrowRight}')

    expect(screen.getByRole('tab', { name: 'Tab 1' })).toHaveFocus()
  })

  it('moves focus from the first to the last tab button with ArrowLeft', async () => {
    const user = userEvent.setup()

    render(
      <TabsList>
        <TabsButton aria-controls="one">Tab 1</TabsButton>
        <TabsButton aria-controls="two">Tab 2</TabsButton>
        <TabsButton aria-controls="three">Tab 3</TabsButton>
      </TabsList>,
    )

    await user.click(screen.getByRole('tab', { name: 'Tab 1' }))
    await user.keyboard('{ArrowLeft}')

    expect(screen.getByRole('tab', { name: 'Tab 3' })).toHaveFocus()
  })

  it('moves focus to the first tab button with Home', async () => {
    const user = userEvent.setup()

    render(
      <TabsList>
        <TabsButton aria-controls="one">Tab 1</TabsButton>
        <TabsButton aria-controls="two">Tab 2</TabsButton>
        <TabsButton aria-controls="three">Tab 3</TabsButton>
      </TabsList>,
    )

    await user.click(screen.getByRole('tab', { name: 'Tab 2' }))
    await user.keyboard('{Home}')

    expect(screen.getByRole('tab', { name: 'Tab 1' })).toHaveFocus()
  })

  it('moves focus to the last tab button with End', async () => {
    const user = userEvent.setup()

    render(
      <TabsList>
        <TabsButton aria-controls="one">Tab 1</TabsButton>
        <TabsButton aria-controls="two">Tab 2</TabsButton>
        <TabsButton aria-controls="three">Tab 3</TabsButton>
      </TabsList>,
    )

    await user.click(screen.getByRole('tab', { name: 'Tab 2' }))
    await user.keyboard('{End}')

    expect(screen.getByRole('tab', { name: 'Tab 3' })).toHaveFocus()
  })

  it('skips a disabled tab button with the arrow keys', async () => {
    const user = userEvent.setup()

    render(
      <TabsList>
        <TabsButton aria-controls="one">Tab 1</TabsButton>
        <TabsButton aria-controls="two" disabled>
          Tab 2
        </TabsButton>
        <TabsButton aria-controls="three">Tab 3</TabsButton>
      </TabsList>,
    )

    await user.click(screen.getByRole('tab', { name: 'Tab 1' }))
    await user.keyboard('{ArrowRight}')

    expect(screen.getByRole('tab', { name: 'Tab 3' })).toHaveFocus()
  })

  it('does not move focus with ArrowDown', async () => {
    const user = userEvent.setup()

    render(
      <TabsList>
        <TabsButton aria-controls="one">Tab 1</TabsButton>
        <TabsButton aria-controls="two">Tab 2</TabsButton>
      </TabsList>,
    )

    const firstTab = screen.getByRole('tab', { name: 'Tab 1' })

    await user.click(firstTab)
    await user.keyboard('{ArrowDown}')

    expect(firstTab).toHaveFocus()
  })
})
