/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { CloseIcon } from '@amsterdam/design-system-react-icons'
import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { Button } from './Button'

describe('Button', () => {
  it('renders', () => {
    render(<Button>Click me!</Button>)

    const button = screen.getByRole('button', {
      name: 'Click me!',
    })

    expect(button).toBeInTheDocument()
    expect(button).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<Button>Click me!</Button>)

    const button = screen.getByRole('button', {
      name: 'Click me!',
    })

    expect(button).toHaveClass('ams-button')
  })

  it('renders an extra class name', () => {
    render(<Button className="extra">Click me!</Button>)

    const button = screen.getByRole('button', {
      name: 'Click me!',
    })

    expect(button).toHaveClass('ams-button extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLButtonElement>()

    render(<Button ref={ref}>Click me!</Button>)

    const button = screen.getByRole('button', {
      name: 'Click me!',
    })

    expect(ref.current).toBe(button)
  })

  it('passes additional props', () => {
    render(<Button aria-hidden={false} data-test="data-test" id="id" />)

    const button = screen.getByRole('button')

    expect(button).toHaveAttribute('aria-hidden', 'false')
    expect(button).toHaveAttribute('id', 'id')
    expect(button).toHaveAttribute('data-test', 'data-test')
  })

  it('renders the class name for variant ‘primary’ by default', () => {
    render(<Button>primary</Button>)

    const button = screen.getByRole('button', {
      name: 'primary',
    })

    expect(button).toBeInTheDocument()
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveClass('ams-button--primary')
  })

  it('renders no iconOnly class name by default', () => {
    render(<Button icon={CloseIcon}>Sluiten</Button>)

    const button = screen.getByRole('button', { name: 'Sluiten' })

    expect(button).not.toHaveClass('ams-button--icon-only')
  })

  it('renders the class name for each variant', () => {
    render(
      <>
        <Button variant="primary">primary</Button>
        <Button variant="secondary">secondary</Button>
        <Button variant="tertiary">tertiary</Button>
      </>,
    )

    const buttonPrimary = screen.getByRole('button', {
      name: 'primary',
    })

    const buttonSecondary = screen.getByRole('button', {
      name: 'secondary',
    })

    const buttonTertiary = screen.getByRole('button', {
      name: 'tertiary',
    })

    expect(buttonPrimary).toBeInTheDocument()
    expect(buttonPrimary).toHaveClass('ams-button--primary')
    expect(buttonSecondary).toBeInTheDocument()
    expect(buttonSecondary).toHaveClass('ams-button--secondary')
    expect(buttonTertiary).toBeInTheDocument()
    expect(buttonTertiary).toHaveClass('ams-button--tertiary')
  })

  it('renders the class name when iconOnly', () => {
    render(
      <Button icon={CloseIcon} iconOnly>
        Sluiten
      </Button>,
    )

    const button = screen.getByRole('button', { name: 'Sluiten' })

    expect(button).toHaveClass('ams-button--icon-only')
  })

  it('is disabled when disabled, for each variant', () => {
    render(
      <>
        <Button disabled variant="primary">
          primary
        </Button>
        <Button disabled variant="secondary">
          secondary
        </Button>
        <Button disabled variant="tertiary">
          tertiary
        </Button>
      </>,
    )

    const buttonPrimary = screen.getByRole('button', {
      name: 'primary',
    })

    const buttonSecondary = screen.getByRole('button', {
      name: 'secondary',
    })

    const buttonTertiary = screen.getByRole('button', {
      name: 'tertiary',
    })

    expect(buttonPrimary).toBeInTheDocument()
    expect(buttonPrimary).toBeDisabled()
    expect(buttonSecondary).toBeInTheDocument()
    expect(buttonSecondary).toBeDisabled()
    expect(buttonTertiary).toBeInTheDocument()
    expect(buttonTertiary).toBeDisabled()
  })

  it('renders no icon by default', () => {
    render(<Button>Sluiten</Button>)

    const button = screen.getByRole('button', { name: 'Sluiten' })
    const icon = button.querySelector('.ams-icon')

    expect(icon).not.toBeInTheDocument()
  })

  it('renders the icon after the label', () => {
    render(
      <Button icon={CloseIcon}>
        <span>Sluiten</span>
      </Button>,
    )

    const button = screen.getByRole('button', {
      name: 'Sluiten',
    })
    const icon = button.querySelector('.ams-icon:last-child')

    expect(button).toBeInTheDocument()
    expect(icon).toBeInTheDocument()
  })

  it('renders the icon before the label when iconBefore', () => {
    render(
      <Button icon={CloseIcon} iconBefore>
        <span>Sluiten</span>
      </Button>,
    )

    const button = screen.getByRole('button', {
      name: 'Sluiten',
    })
    const icon = button.querySelector('.ams-icon:first-child')

    expect(button).toBeInTheDocument()
    expect(icon).toBeInTheDocument()
  })

  it('renders only the icon when iconOnly', () => {
    render(
      <Button icon={CloseIcon} iconOnly variant="tertiary">
        Sluiten
      </Button>,
    )

    const button = screen.getByRole('button', {
      name: 'Sluiten',
    })
    const icon = button.querySelector('.ams-icon')
    const label = button.querySelector('.ams-visually-hidden')

    expect(button).toBeInTheDocument()
    expect(icon).toBeInTheDocument()
    expect(label).toBeInTheDocument()
  })

  it('renders no icon before the label without iconBefore', () => {
    render(
      <Button icon={CloseIcon}>
        <span>Sluiten</span>
      </Button>,
    )

    const button = screen.getByRole('button', { name: 'Sluiten' })

    expect(button.querySelectorAll('.ams-icon')).toHaveLength(1)
    expect(button.querySelector('.ams-icon:first-child')).not.toBeInTheDocument()
  })

  it('renders no icon after the label when iconBefore', () => {
    render(
      <Button icon={CloseIcon} iconBefore>
        <span>Sluiten</span>
      </Button>,
    )

    const button = screen.getByRole('button', { name: 'Sluiten' })

    expect(button.querySelectorAll('.ams-icon')).toHaveLength(1)
    expect(button.querySelector('.ams-icon:last-child')).not.toBeInTheDocument()
  })

  it('renders no icon after the label when iconOnly', () => {
    render(
      <Button icon={CloseIcon} iconOnly>
        Sluiten
      </Button>,
    )

    const button = screen.getByRole('button', { name: 'Sluiten' })

    expect(button.querySelectorAll('.ams-icon')).toHaveLength(1)
    expect(button.querySelector('.ams-icon:last-child')).not.toBeInTheDocument()
  })

  it('renders a visible label when the icon is not iconOnly', () => {
    render(<Button icon={CloseIcon}>Sluiten</Button>)

    const button = screen.getByRole('button', { name: 'Sluiten' })

    expect(button.querySelector('.ams-visually-hidden')).not.toBeInTheDocument()
  })

  it('sets type ‘button’ by default', () => {
    render(<Button>Verzenden</Button>)

    const button = screen.getByRole('button', { name: 'Verzenden' })

    expect(button).toHaveAttribute('type', 'button')
  })

  it('sets a custom type', () => {
    render(<Button type="submit">Verzenden</Button>)

    const button = screen.getByRole('button', { name: 'Verzenden' })

    expect(button).toHaveAttribute('type', 'submit')
  })
})
