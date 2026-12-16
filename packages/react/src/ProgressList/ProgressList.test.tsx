/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { ProgressList, progressListHeadingLevels } from './ProgressList'

describe('ProgressList', () => {
  it('renders', () => {
    render(<ProgressList headingLevel={3} />)

    const list = screen.getByRole('list')

    expect(list).toBeInTheDocument()
    expect(list).toBeVisible()
    expect(list.tagName).toBe('OL')
  })

  it('renders the design system class name', () => {
    render(<ProgressList headingLevel={3} />)

    const list = screen.getByRole('list')

    expect(list).toHaveClass('ams-progress-list')
  })

  it('renders an extra class name', () => {
    render(<ProgressList className="extra" headingLevel={3} />)

    const list = screen.getByRole('list')

    expect(list).toHaveClass('ams-progress-list extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLOListElement>()

    render(<ProgressList headingLevel={3} ref={ref} />)

    const list = screen.getByRole('list')

    expect(ref.current).toBe(list)
  })

  it('passes additional props', () => {
    render(<ProgressList aria-hidden="false" data-test="data-test" headingLevel={2} id="id" />)

    const component = screen.getByRole('list')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  progressListHeadingLevels.forEach((level) => {
    it(`renders the class name for headingLevel ${level}`, () => {
      render(<ProgressList headingLevel={level} />)

      const list = screen.getByRole('list')

      expect(list).toHaveClass(`ams-progress-list--heading-${level}`)
    })

    it(`renders its step headings at level ${level}`, () => {
      render(
        <ProgressList headingLevel={level}>
          <ProgressList.Step heading={`Heading ${level}`} />
        </ProgressList>,
      )

      const heading = screen.getByRole('heading', { level, name: `Heading ${level}` })

      expect(heading).toBeInTheDocument()
    })
  })

  it('renders a custom completedAccessibleText', () => {
    render(
      <ProgressList completedAccessibleText="Completed" headingLevel={3}>
        <ProgressList.Step heading="Aanvraag" status="completed" />
      </ProgressList>,
    )

    const heading = screen.getByRole('heading', { name: 'Completed: Aanvraag' })

    expect(heading).toBeInTheDocument()
  })

  it('renders a custom currentAccessibleText', () => {
    render(
      <ProgressList currentAccessibleText="In progress" headingLevel={3}>
        <ProgressList.Step heading="Beoordeling" status="current" />
      </ProgressList>,
    )

    const heading = screen.getByRole('heading', { name: 'In progress: Beoordeling' })

    expect(heading).toBeInTheDocument()
  })

  it('renders no accessible text for an empty completedAccessibleText', () => {
    render(
      <ProgressList completedAccessibleText="" headingLevel={3}>
        <ProgressList.Step heading="Aanvraag" status="completed" />
      </ProgressList>,
    )

    const heading = screen.getByRole('heading', { name: 'Aanvraag' })

    expect(heading).toBeInTheDocument()
  })

  it('renders no buttons by default', () => {
    render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="one">Content</ProgressList.Step>
        <ProgressList.Step heading="two">Content</ProgressList.Step>
      </ProgressList>,
    )

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('renders a default completedAccessibleText', () => {
    render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="Aanvraag" status="completed" />
      </ProgressList>,
    )

    const heading = screen.getByRole('heading', { name: 'Klaar: Aanvraag' })

    expect(heading).toBeInTheDocument()
  })

  it('renders a default currentAccessibleText', () => {
    render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="Beoordeling" status="current" />
      </ProgressList>,
    )

    const heading = screen.getByRole('heading', { name: 'Bezig: Beoordeling' })

    expect(heading).toBeInTheDocument()
  })

  it('renders completedAccessibleText as visually hidden text', () => {
    render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="Aanvraag" status="completed" />
      </ProgressList>,
    )

    const heading = screen.getByRole('heading', { name: 'Klaar: Aanvraag' })
    const text = heading.querySelector('.ams-visually-hidden')

    expect(text).toHaveTextContent('Klaar:')
  })

  it('renders currentAccessibleText as visually hidden text', () => {
    render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="Beoordeling" status="current" />
      </ProgressList>,
    )

    const heading = screen.getByRole('heading', { name: 'Bezig: Beoordeling' })
    const text = heading.querySelector('.ams-visually-hidden')

    expect(text).toHaveTextContent('Bezig:')
  })

  it('renders its subcomponents', () => {
    render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step hasSubsteps heading="Step">
          <ProgressList.Substeps>
            <ProgressList.Substep>Substep</ProgressList.Substep>
          </ProgressList.Substeps>
        </ProgressList.Step>
      </ProgressList>,
    )

    const [mainList, subStepsList] = screen.getAllByRole('list')

    expect(mainList).toHaveClass('ams-progress-list')
    expect(subStepsList).toHaveClass('ams-progress-list-substeps')

    // Main step is the only list item directly under the main list.
    const [mainStep] = within(mainList).getAllByRole('listitem')

    expect(mainStep).toHaveClass('ams-progress-list__step ams-progress-list__step--has-substeps')

    // Substeps are listitems under the substeps list.
    const [subStep] = within(subStepsList).getAllByRole('listitem')

    expect(subStep).toHaveClass('ams-progress-list-substeps__step')
  })

  it('ignores arrow keys by default', () => {
    render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="one">Content</ProgressList.Step>
        <ProgressList.Step heading="two">Content</ProgressList.Step>
      </ProgressList>,
    )

    const list = screen.getByRole('list')
    const onKeyDown = vi.fn()

    list.addEventListener('keydown', onKeyDown)

    for (const key of ['ArrowDown', 'ArrowUp', 'Home', 'End']) {
      fireEvent.keyDown(list, { key })
    }

    // Events fire on the element, but none are intercepted (no preventDefault called)
    expect(onKeyDown).toHaveBeenCalledTimes(4)

    for (const call of onKeyDown.mock.calls) {
      expect(call[0].defaultPrevented).toBe(false)
    }
  })

  describe('when collapsible', () => {
    it('moves focus between the step buttons with the arrow keys', async () => {
      const user = userEvent.setup()

      render(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step heading="one">Content</ProgressList.Step>
          <ProgressList.Step heading="two">Content</ProgressList.Step>
          <ProgressList.Step heading="three">Content</ProgressList.Step>
        </ProgressList>,
      )

      const firstButton = screen.getByRole('button', { name: /one/ })
      const thirdButton = screen.getByRole('button', { name: /three/ })

      await user.click(firstButton)

      expect(firstButton).toHaveFocus()

      await user.keyboard('{ArrowDown}')
      await user.keyboard('{ArrowDown}')

      expect(thirdButton).toHaveFocus()
      expect(firstButton).not.toHaveFocus()

      // Rotating: wraps from last to first
      await user.keyboard('{ArrowDown}')

      expect(firstButton).toHaveFocus()
    })
  })
})
