/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { TabsButton } from './TabsButton'
import { TabsContext } from './TabsContext'

const TestIcon = () => <svg className="test-icon" />

describe('Tabs.Button', () => {
  it('renders', () => {
    render(<TabsButton aria-controls="one" />)

    const component = screen.getByRole('tab')

    expect(component).toBeInTheDocument()
  })

  it('renders the design system class name', () => {
    render(<TabsButton aria-controls="one" />)

    const component = screen.getByRole('tab')

    expect(component).toHaveClass('ams-tabs__button')
  })

  it('renders an extra class name', () => {
    render(<TabsButton aria-controls="one" className="extra" />)

    const component = screen.getByRole('tab')

    expect(component).toHaveClass('ams-tabs__button extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLButtonElement>()

    render(<TabsButton aria-controls="one" ref={ref} />)

    const component = screen.getByRole('tab')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<TabsButton aria-controls="one" data-test="data-test" />)

    const component = screen.getByRole('tab')

    expect(component).toHaveAttribute('id', 'button-one')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('is not selected by default', () => {
    render(<TabsButton aria-controls="one" />)

    const component = screen.getByRole('tab')

    expect(component).toHaveAttribute('aria-selected', 'false')
  })

  it('is selected when activeTabId is its aria-controls', () => {
    render(
      <TabsContext.Provider value={{ activeTabId: 'one', updateTab: vi.fn() }}>
        <TabsButton aria-controls="one" />
      </TabsContext.Provider>,
    )

    const component = screen.getByRole('tab')

    expect(component).toHaveAttribute('aria-selected', 'true')
  })

  it('renders its label', () => {
    render(<TabsButton aria-controls="one">Label</TabsButton>)

    const component = screen.getByRole('tab', { name: 'Label' })

    expect(component).toBeInTheDocument()
  })

  it('renders the badge', () => {
    render(
      <TabsButton aria-controls="one" badge={{ color: 'red', label: 3 }}>
        Label
      </TabsButton>,
    )

    const component = screen.getByRole('tab', { name: 'Label 3' })
    const badge = screen.getByText('3')

    expect(badge).toHaveClass('ams-badge ams-badge--red')
    expect(component).toContainElement(badge)
    expect(component).not.toHaveAttribute('badge')
  })

  it('renders a badge with a string label without color', () => {
    render(
      <TabsButton aria-controls="one" badge={{ label: 'Nieuw' }}>
        Label
      </TabsButton>,
    )

    const component = screen.getByRole('tab', { name: 'Label Nieuw' })
    const badge = screen.getByText('Nieuw')

    expect(badge).toHaveAttribute('class', 'ams-badge')
    expect(component).toContainElement(badge)
  })

  it('renders the badge when its label is zero', () => {
    render(
      <TabsButton aria-controls="one" badge={{ label: 0 }}>
        Label
      </TabsButton>,
    )

    const component = screen.getByRole('tab', { name: 'Label 0' })

    expect(component).toContainElement(screen.getByText('0'))
  })

  it('derives its id from aria-controls', () => {
    const { container } = render(<TabsButton aria-controls="one" />)

    const component = container.querySelector('#button-one')

    expect(component).toBeInTheDocument()
  })

  it('links the button to its panel with aria-controls', () => {
    render(<TabsButton aria-controls="one" />)

    const component = screen.getByRole('tab')

    expect(component).toHaveAttribute('aria-controls', 'one')
  })

  it('calls updateTab with its aria-controls when clicked', async () => {
    const user = userEvent.setup()
    const mockUpdateTab = vi.fn()

    render(
      <TabsContext.Provider value={{ updateTab: mockUpdateTab }}>
        <TabsButton aria-controls="one">Label</TabsButton>
      </TabsContext.Provider>,
    )

    const button = screen.getByRole('tab', { name: 'Label' })
    await user.click(button)

    expect(mockUpdateTab).toHaveBeenCalledWith('one')
  })

  it('sets tabindex ‘0’ when selected', () => {
    render(
      <TabsContext.Provider value={{ activeTabId: 'one', updateTab: vi.fn() }}>
        <TabsButton aria-controls="one" />
      </TabsContext.Provider>,
    )

    const component = screen.getByRole('tab')

    expect(component).toHaveAttribute('tabindex', '0')
  })

  it('sets tabindex ‘-1’ when not selected', () => {
    render(<TabsButton aria-controls="one" />)

    const component = screen.getByRole('tab')

    expect(component).toHaveAttribute('tabindex', '-1')
  })

  it('does not select its tab when onClick calls preventDefault', async () => {
    const user = userEvent.setup()
    const mockUpdateTab = vi.fn()

    render(
      <TabsContext.Provider value={{ updateTab: mockUpdateTab }}>
        <TabsButton aria-controls="one" onClick={(event) => event.preventDefault()}>
          Label
        </TabsButton>
      </TabsContext.Provider>,
    )

    const button = screen.getByRole('tab', { name: 'Label' })
    await user.click(button)

    expect(mockUpdateTab).not.toHaveBeenCalled()
  })

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(
      <TabsButton aria-controls="one" onClick={onClick}>
        Label
      </TabsButton>,
    )

    const button = screen.getByRole('tab', { name: 'Label' })
    await user.click(button)

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('renders no icon by default', () => {
    const { container } = render(<TabsButton aria-controls="one">Label</TabsButton>)

    const icon = container.querySelector('.ams-icon')

    expect(icon).not.toBeInTheDocument()
  })

  it('renders an icon', () => {
    render(
      <TabsButton aria-controls="one" icon={TestIcon}>
        Label
      </TabsButton>,
    )

    const component = screen.getByRole('tab', { name: 'Label' })
    const icon = component.querySelector('.test-icon')

    expect(icon).toBeInTheDocument()
  })

  it('sets type ‘button’', () => {
    render(<TabsButton aria-controls="one" />)

    const component = screen.getByRole('tab')

    expect(component).toHaveAttribute('type', 'button')
  })
})
