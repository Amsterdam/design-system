/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { Tabs } from './Tabs'

describe('Tabs.Panel', () => {
  it('renders', () => {
    render(
      <Tabs>
        <Tabs.List>
          <Tabs.Button aria-controls="one" />
        </Tabs.List>
        <Tabs.Panel id="one" />
      </Tabs>,
    )

    const component = screen.getByRole('tabpanel')

    expect(component).toBeInTheDocument()
  })

  it('renders the design system class name', () => {
    render(
      <Tabs>
        <Tabs.List>
          <Tabs.Button aria-controls="one" />
        </Tabs.List>
        <Tabs.Panel id="one" />
      </Tabs>,
    )

    const component = screen.getByRole('tabpanel')

    expect(component).toHaveClass('ams-tabs__panel')
  })

  it('renders an extra class name', () => {
    render(
      <Tabs>
        <Tabs.List>
          <Tabs.Button aria-controls="one" />
        </Tabs.List>
        <Tabs.Panel className="extra" id="one" />
      </Tabs>,
    )

    const component = screen.getByRole('tabpanel')

    expect(component).toHaveClass('ams-tabs__panel extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <Tabs>
        <Tabs.List>
          <Tabs.Button aria-controls="one" />
        </Tabs.List>
        <Tabs.Panel id="one" ref={ref} />
      </Tabs>,
    )

    const component = screen.getByRole('tabpanel')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(
      <Tabs>
        <Tabs.List>
          <Tabs.Button aria-controls="one" />
        </Tabs.List>
        <Tabs.Panel aria-controls="one" data-test="data-test" id="one" />
      </Tabs>,
    )

    const component = screen.getByRole('tabpanel')

    expect(component).toHaveAttribute('id', 'one')
    expect(component).toHaveAttribute('data-test', 'data-test')
    expect(component).toHaveAttribute('aria-controls', 'one')
  })

  it('uses a custom id', () => {
    render(
      <Tabs>
        <Tabs.List>
          <Tabs.Button aria-controls="one" />
        </Tabs.List>
        <Tabs.Panel id="one" />
      </Tabs>,
    )

    const component = screen.getByRole('tabpanel')

    expect(component).toHaveAttribute('id', 'one')
  })

  it('labels the panel with its button with aria-labelledby', () => {
    render(
      <Tabs>
        <Tabs.List>
          <Tabs.Button aria-controls="one" />
        </Tabs.List>
        <Tabs.Panel id="one" />
      </Tabs>,
    )

    const component = screen.getByRole('tabpanel')

    expect(component).toHaveAttribute('aria-labelledby', 'button-one')
  })

  it('sets tabindex ‘0’', () => {
    render(
      <Tabs>
        <Tabs.List>
          <Tabs.Button aria-controls="one" />
        </Tabs.List>
        <Tabs.Panel id="one" />
      </Tabs>,
    )

    const component = screen.getByRole('tabpanel')

    expect(component).toHaveAttribute('tabindex', '0')
  })

  it('renders nothing when its tab is not active', () => {
    render(
      <Tabs>
        <Tabs.List>
          <Tabs.Button aria-controls="one" />
          <Tabs.Button aria-controls="two" />
        </Tabs.List>
        <Tabs.Panel id="one">Content 1</Tabs.Panel>
        <Tabs.Panel id="two">Content 2</Tabs.Panel>
      </Tabs>,
    )

    const component = screen.queryByText('Content 2')

    expect(component).not.toBeInTheDocument()
  })
})
