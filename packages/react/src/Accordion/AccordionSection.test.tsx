/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { Accordion } from './Accordion'

describe('Accordion.Section', () => {
  const testLabel = 'Test title'
  const testContent = 'Test content'

  it('renders', () => {
    const { container } = render(<Accordion.Section label={testLabel}>{testContent}</Accordion.Section>)

    const accordionSection = container.querySelector('.ams-accordion__section')

    expect(accordionSection).toBeInTheDocument()
    expect(accordionSection).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<Accordion.Section label={testLabel}>{testContent}</Accordion.Section>)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-accordion__section')
  })

  it('renders an extra class name', () => {
    const { container } = render(
      <Accordion.Section className="test" label={testLabel}>
        {testContent}
      </Accordion.Section>,
    )

    const accordionSection = container.querySelector('.ams-accordion__section')

    expect(accordionSection).toHaveClass('test')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()

    const { container } = render(
      <Accordion.Section label={testLabel} ref={ref}>
        {testContent}
      </Accordion.Section>,
    )

    const accordionSection = container.querySelector('.ams-accordion__section')

    expect(ref.current).toBe(accordionSection)
  })

  it('passes additional props', () => {
    const { container } = render(
      <Accordion.Section aria-hidden={false} data-test="data-test" id="id" label={testLabel} />,
    )

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders a section element by default', () => {
    render(
      <Accordion headingLevel={2}>
        <Accordion.Section label={testLabel}>{testContent}</Accordion.Section>
      </Accordion>,
    )

    const sectionQuery = screen.queryByRole('region')

    expect(sectionQuery).toBeInTheDocument()
  })

  it('renders a div element for sectionAs ‘div’', () => {
    render(
      <Accordion headingLevel={2} sectionAs="div">
        <Accordion.Section label={testLabel}>{testContent}</Accordion.Section>
      </Accordion>,
    )

    const sectionQuery = screen.queryByRole('region')

    expect(sectionQuery).not.toBeInTheDocument()
  })

  it('renders its label as a heading at the level of headingLevel', () => {
    render(
      <Accordion headingLevel={3}>
        <Accordion.Section label={testLabel}>{testContent}</Accordion.Section>
      </Accordion>,
    )

    const heading = screen.getByRole('heading', {
      level: 3,
      name: testLabel,
    })

    expect(heading).toBeInTheDocument()
    expect(heading).toBeVisible()
  })

  it('renders the heading at the level of headingLevel', () => {
    render(
      <>
        <Accordion headingLevel={2}>
          <Accordion.Section label="Level 2">{testContent}</Accordion.Section>
        </Accordion>
        <Accordion headingLevel={4}>
          <Accordion.Section label="Level 4">{testContent}</Accordion.Section>
        </Accordion>
      </>,
    )

    const headingLevel2 = screen.getByRole('heading', {
      level: 2,
      name: 'Level 2',
    })

    const headingLevel4 = screen.getByRole('heading', {
      level: 4,
      name: 'Level 4',
    })

    expect(headingLevel2).toBeInTheDocument()
    expect(headingLevel4).toBeInTheDocument()
  })

  it('renders the design system class names for the button and the panel', () => {
    const { container } = render(<Accordion.Section label={testLabel}>{testContent}</Accordion.Section>)

    const button = screen.getByRole('button', {
      name: testLabel,
    })
    const section = container.querySelector('.ams-accordion__panel')

    expect(button).toHaveClass('ams-accordion__button')
    expect(section).toBeInTheDocument()
  })

  it('toggles the expanded class name when the button is clicked', async () => {
    const user = userEvent.setup()

    render(<Accordion.Section label={testLabel}>{testContent}</Accordion.Section>)

    const button = screen.getByRole('button', {
      name: testLabel,
    })
    const sectionContent = screen.getByText(testContent)

    expect(sectionContent).not.toHaveClass('ams-accordion__panel--expanded')

    await user.click(button)

    expect(sectionContent).toHaveClass('ams-accordion__panel--expanded')

    await user.click(button)

    expect(sectionContent).not.toHaveClass('ams-accordion__panel--expanded')
  })

  it('renders the expanded class name when defaultExpanded', () => {
    render(
      <Accordion.Section defaultExpanded label={testLabel}>
        {testContent}
      </Accordion.Section>,
    )

    const sectionContent = screen.getByText(testContent)

    expect(sectionContent).toHaveClass('ams-accordion__panel--expanded')
  })

  it('calls onToggle with the new state when the button is clicked', async () => {
    const user = userEvent.setup()

    const onToggle = vi.fn()

    render(
      <Accordion.Section label={testLabel} onToggle={onToggle}>
        {testContent}
      </Accordion.Section>,
    )

    const button = screen.getByRole('button', { name: testLabel })

    await user.click(button)

    expect(onToggle).toHaveBeenCalledTimes(1)
    expect(onToggle).toHaveBeenCalledWith(true)

    await user.click(button)

    expect(onToggle).toHaveBeenLastCalledWith(false)
  })

  it('does not throw without onToggle', async () => {
    const user = userEvent.setup()

    render(<Accordion.Section label={testLabel}>{testContent}</Accordion.Section>)

    const button = screen.getByRole('button', { name: testLabel })

    await expect(user.click(button)).resolves.toBeUndefined()
  })

  it('renders a chevron icon in the button', () => {
    render(<Accordion.Section label={testLabel}>{testContent}</Accordion.Section>)

    const button = screen.getByRole('button', {
      name: testLabel,
    })
    const icon = button ? button.querySelector('svg:only-child') : null

    expect(icon).toBeInTheDocument()
  })

  it('supports the deprecated expanded prop', () => {
    render(
      <Accordion.Section expanded label={testLabel}>
        {testContent}
      </Accordion.Section>,
    )

    const sectionContent = screen.getByText(testContent)

    expect(sectionContent).toHaveClass('ams-accordion__panel--expanded')
  })

  it('prefers defaultExpanded over expanded', () => {
    render(
      <Accordion.Section defaultExpanded={false} expanded label={testLabel}>
        {testContent}
      </Accordion.Section>,
    )

    const sectionContent = screen.getByText(testContent)

    expect(sectionContent).not.toHaveClass('ams-accordion__panel--expanded')
  })

  it('warns when the deprecated expanded prop is used', () => {
    const spy = vi.spyOn(console, 'warn').mockImplementation(() => {})

    render(
      <Accordion.Section expanded label={testLabel}>
        {testContent}
      </Accordion.Section>,
    )

    expect(spy).toHaveBeenCalledWith(
      '@deprecated The `expanded` prop of Accordion Section has been renamed. Use `defaultExpanded` instead.',
    )

    spy.mockRestore()
  })
})
