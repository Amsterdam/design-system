/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { Accordion } from './Accordion'

describe('Accordion', () => {
  it('renders', () => {
    const { container } = render(<Accordion headingLevel={2} />)

    const accordion = container.querySelector('.ams-accordion')

    expect(accordion).toBeInTheDocument()
    expect(accordion).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<Accordion headingLevel={2} />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-accordion')
  })

  it('renders an extra class name', () => {
    const { container } = render(<Accordion className="test" headingLevel={2} />)

    const accordion = container.querySelector('.ams-accordion')

    expect(accordion).toHaveClass('test')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()

    const { container } = render(<Accordion headingLevel={2} ref={ref} />)

    const accordion = container.querySelector('.ams-accordion')

    expect(ref.current).toBe(accordion)
  })

  it('passes additional props', () => {
    const { container } = render(<Accordion aria-hidden={false} data-test="data-test" headingLevel={2} id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders a section element for each section by default', () => {
    render(
      <Accordion headingLevel={2}>
        <Accordion.Section label="one" />
        <Accordion.Section label="two" />
      </Accordion>,
    )

    const sections = screen.getAllByRole('region')

    expect(sections).toHaveLength(2)
  })

  it('renders a div element for each section for sectionAs ‘div’', () => {
    render(
      <Accordion headingLevel={2} sectionAs="div">
        <Accordion.Section label="one" />
        <Accordion.Section label="two" />
      </Accordion>,
    )

    const panels = screen
      .getAllByRole('button')
      .map((button) => document.getElementById(button.getAttribute('aria-controls') ?? ''))

    expect(panels).toHaveLength(2)
    panels.forEach((panel) => expect(panel).toBeInstanceOf(HTMLDivElement))
  })

  it('renders the heading at the level of headingLevel', () => {
    render(
      <Accordion headingLevel={3}>
        <Accordion.Section label="one" />
        <Accordion.Section label="two" />
      </Accordion>,
    )

    const headings = screen.getAllByRole('heading', { level: 3 })

    expect(headings).toHaveLength(2)
  })

  it('renders its subcomponents', () => {
    render(
      <Accordion headingLevel={2}>
        <Accordion.Section label="one" />
        <Accordion.Section label="two" />
        <Accordion.Section label="three" />
      </Accordion>,
    )

    const buttons = screen.getAllByRole('button')

    expect(buttons).toHaveLength(3)
  })

  it('moves focus between the section buttons with the arrow keys', async () => {
    const user = userEvent.setup()

    render(
      <Accordion headingLevel={2}>
        <Accordion.Section label="one" />
        <Accordion.Section label="two" />
        <Accordion.Section label="three" />
      </Accordion>,
    )

    const firstButton = screen.getByRole('button', { name: 'one' })
    const thirdButton = screen.getByRole('button', { name: 'three' })

    await user.click(firstButton)

    expect(firstButton).toHaveFocus()

    // Click the down arrow key twice
    await user.keyboard('{ArrowDown}')
    await user.keyboard('{ArrowDown}')

    expect(thirdButton).toHaveFocus()
    expect(firstButton).not.toHaveFocus()

    await user.keyboard('{ArrowDown}')

    expect(firstButton).toHaveFocus()
  })
})
