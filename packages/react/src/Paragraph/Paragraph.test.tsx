/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { Paragraph } from './Paragraph'

describe('Paragraph', () => {
  it('renders', () => {
    render(<Paragraph />)

    const paragraph = screen.getByRole('paragraph')

    expect(paragraph).toBeInTheDocument()
  })

  it('renders the design system class name', () => {
    render(<Paragraph />)

    const paragraph = screen.getByRole('paragraph')

    expect(paragraph).toHaveClass('ams-paragraph')
  })

  it('renders an extra class name', () => {
    render(<Paragraph className="intro" />)

    const paragraph = screen.getByRole('paragraph')

    expect(paragraph).toHaveClass('intro')
    expect(paragraph).toHaveClass('ams-paragraph')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLParagraphElement>()

    render(<Paragraph ref={ref} />)
    const paragraph = screen.getByRole('paragraph')

    expect(ref.current).toBe(paragraph)
  })

  it('passes additional props', () => {
    render(<Paragraph aria-hidden={false} data-test="data-test" id="id" />)

    const paragraph = screen.getByRole('paragraph')

    expect(paragraph).toHaveAttribute('aria-hidden', 'false')
    expect(paragraph).toHaveAttribute('id', 'id')
    expect(paragraph).toHaveAttribute('data-test', 'data-test')
  })

  it('displays as a block', () => {
    render(<Paragraph />)

    const paragraph = screen.getByRole('paragraph')

    expect(paragraph).toHaveStyle({ display: 'block' })
  })

  it('renders inline markup in its children', () => {
    render(
      <Paragraph>
        Hello, <strong>world</strong>
      </Paragraph>,
    )

    const paragraph = screen.getByRole('paragraph')
    const strong = paragraph?.querySelector('strong')

    expect(strong).toBeInTheDocument()
  })

  it('renders no size class name by default', () => {
    render(<Paragraph />)

    const paragraph = screen.getByRole('paragraph')

    expect(paragraph).not.toHaveClass('ams-paragraph--large')
    expect(paragraph).not.toHaveClass('ams-paragraph--small')
  })

  it('renders the class name for size ‘large’', () => {
    render(<Paragraph size="large">Large paragraph</Paragraph>)

    const paragraph = screen.getByRole('paragraph')

    expect(paragraph).toHaveClass('ams-paragraph--large')
  })

  it('wraps its children in a b element for size ‘large’', () => {
    render(<Paragraph size="large">Large text</Paragraph>)

    const paragraph = screen.getByRole('paragraph')
    const bold = paragraph?.querySelector('b')

    expect(bold).toBeInTheDocument()
    expect(bold).toHaveClass('ams-paragraph__b')
  })

  it('renders the class name for size ‘small’', () => {
    render(<Paragraph size="small">Small paragraph</Paragraph>)

    const paragraph = screen.getByRole('paragraph')

    expect(paragraph).toHaveClass('ams-paragraph--small')
  })

  it('wraps its children in a small element for size ‘small’', () => {
    render(<Paragraph size="small">Small text</Paragraph>)

    const paragraph = screen.getByRole('paragraph')
    const small = paragraph?.querySelector('small')

    expect(small).toBeInTheDocument()
    expect(small).toHaveClass('ams-paragraph__small')
  })

  it('renders the class name for color ‘inverse’', () => {
    render(<Paragraph color="inverse">Paragraph</Paragraph>)

    const paragraph = screen.getByRole('paragraph')

    expect(paragraph).toHaveClass('ams-paragraph--inverse')
  })
})
