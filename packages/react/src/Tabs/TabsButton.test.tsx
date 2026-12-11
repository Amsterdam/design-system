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

  it('renders its label', () => {
    render(<TabsButton aria-controls="one">Label</TabsButton>)

    const component = screen.getByRole('tab', { name: 'Label' })

    expect(component).toBeInTheDocument()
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
})
