/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { Metadata } from './Metadata'

describe('Metadata', () => {
  it('renders', () => {
    render(<Metadata />)

    const component = screen.getByRole('paragraph')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(<Metadata />)

    const component = screen.getByRole('paragraph')

    expect(component).toHaveClass('ams-metadata')
  })

  it('renders an extra class name', () => {
    render(<Metadata className="extra" />)

    const component = screen.getByRole('paragraph')

    expect(component).toHaveClass('ams-metadata extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLParagraphElement>()

    render(<Metadata ref={ref} />)

    const component = screen.getByRole('paragraph')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    render(<Metadata aria-hidden={false} data-test="data-test" id="id" />)

    const component = screen.getByRole('paragraph')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('data-test', 'data-test')
    expect(component).toHaveAttribute('id', 'id')
  })

  it('renders no size or color class name by default', () => {
    render(<Metadata />)

    const component = screen.getByRole('paragraph')

    expect(component).not.toHaveClass('ams-metadata--small')
    expect(component).not.toHaveClass('ams-metadata--inverse')
  })

  it('renders the class name for color ‘inverse’', () => {
    render(<Metadata color="inverse" />)

    const component = screen.getByRole('paragraph')

    expect(component).toHaveClass('ams-metadata--inverse')
  })

  it('reads as one line of text with its separator', () => {
    render(
      <Metadata>
        <time dateTime="2026-01-01">1 januari 2026</time>
        <Metadata.Separator />
        Belastingen, Wonen, WOZ
      </Metadata>,
    )

    const component = screen.getByRole('paragraph')

    expect(component.querySelectorAll('.ams-metadata__separator')).toHaveLength(1)
    expect(component.textContent).toBe('1 januari 2026 – Belastingen, Wonen, WOZ')
  })

  it('renders no separator for a single item', () => {
    render(
      <Metadata>
        <time dateTime="2025-07-29">29 juli 2025</time>
      </Metadata>,
    )

    const component = screen.getByRole('paragraph')

    expect(component.querySelector('.ams-metadata__separator')).not.toBeInTheDocument()
    expect(component.textContent).toBe('29 juli 2025')
  })

  it('renders the class name for size ‘small’', () => {
    render(<Metadata size="small" />)

    const component = screen.getByRole('paragraph')

    expect(component).toHaveClass('ams-metadata--small')
  })
})
