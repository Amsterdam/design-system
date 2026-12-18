/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { DataList, dataListKeysWidths, dataListOrientations } from './DataList'

describe('DataList', () => {
  it('renders', () => {
    const { container } = render(<DataList />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<DataList />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-data-list')
  })

  it('renders an extra class name', () => {
    const { container } = render(<DataList className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-data-list extra', { exact: true })
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLDListElement>()

    const { container } = render(<DataList ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<DataList aria-hidden="false" data-test="data-test" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders a dl element', () => {
    const { container } = render(<DataList />)

    const component = container.querySelector(':only-child')

    expect(component?.tagName).toBe('DL')
  })

  it('renders no modifier class names by default', () => {
    const { container } = render(<DataList />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-data-list', { exact: true })
  })

  dataListKeysWidths.forEach((keysWidth) => {
    it(`renders the class name for keysWidth ‘${keysWidth}’`, () => {
      const { container } = render(<DataList keysWidth={keysWidth} />)

      const component = container.querySelector(':only-child')

      expect(component).toHaveClass(`ams-data-list ams-data-list--keys-width-${keysWidth}`, { exact: true })
    })
  })

  dataListOrientations.forEach((orientation) => {
    it(`renders the class name for orientation ‘${orientation}’`, () => {
      const { container } = render(<DataList orientation={orientation} />)

      const component = container.querySelector(':only-child')

      expect(component).toHaveClass(`ams-data-list--${orientation}`)
    })
  })

  it('renders combined keysWidth, orientation, and extra class names', () => {
    const { container } = render(<DataList className="extra" keysWidth="medium" orientation="vertical" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-data-list ams-data-list--keys-width-medium ams-data-list--vertical extra', {
      exact: true,
    })
  })

  it('renders its subcomponents', () => {
    render(
      <DataList>
        <DataList.Item>
          <DataList.Key>Geboortedatum</DataList.Key>
          <DataList.Value>1 januari 1990</DataList.Value>
          <DataList.Actions>
            <a href="#">Wijzigen</a>
          </DataList.Actions>
        </DataList.Item>
      </DataList>,
    )

    expect(screen.getByRole('term')).toHaveTextContent('Geboortedatum')
    expect(screen.getByText('1 januari 1990')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Wijzigen' })).toBeInTheDocument()
  })
})
