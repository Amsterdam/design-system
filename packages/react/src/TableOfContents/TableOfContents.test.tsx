/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { TableOfContents } from './TableOfContents'

describe('TableOfContents', () => {
  it('renders', () => {
    const { container } = render(<TableOfContents />)

    const component = container.querySelector(':only-child')

    expect(component).toBeInTheDocument()
    expect(component).toBeVisible()
  })

  it('renders the design system class name', () => {
    const { container } = render(<TableOfContents />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-table-of-contents')
  })

  it('renders an extra class name', () => {
    const { container } = render(<TableOfContents className="extra" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveClass('ams-table-of-contents extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLElement>()

    const { container } = render(<TableOfContents ref={ref} />)

    const component = container.querySelector(':only-child')

    expect(ref.current).toBe(component)
  })

  it('passes additional props', () => {
    const { container } = render(<TableOfContents aria-hidden="false" data-test="data-test" id="id" />)

    const component = container.querySelector(':only-child')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders the heading at level 2 by default', () => {
    render(<TableOfContents heading="Test heading" />)

    const heading = screen.getByRole('heading', { level: 2 })

    expect(heading).toHaveTextContent('Test heading')
  })

  it('renders the heading at the level of headingLevel', () => {
    render(<TableOfContents heading="Test heading" headingLevel={4} />)

    const heading = screen.getByRole('heading', { level: 4 })

    expect(heading).toHaveTextContent('Test heading')
  })

  describe('when collapsible', () => {
    it('toggles aria-expanded and the collapsed class name when clicked', async () => {
      const user = userEvent.setup()

      render(
        <TableOfContents collapsible>
          <TableOfContents.List>
            <TableOfContents.Link href="#a" label="A">
              <TableOfContents.List>
                <TableOfContents.Link href="#a-1" label="A.1" />
              </TableOfContents.List>
            </TableOfContents.Link>
          </TableOfContents.List>
        </TableOfContents>,
      )

      const button = screen.getByRole('button')
      const item = screen.getAllByRole('listitem').find((li) => li.classList.contains('ams-table-of-contents__item'))

      expect(button).toHaveAttribute('aria-expanded', 'false')
      expect(item).toHaveClass('ams-table-of-contents__item--collapsed')

      await user.click(button)

      expect(button).toHaveAttribute('aria-expanded', 'true')
      expect(item).not.toHaveClass('ams-table-of-contents__item--collapsed')

      await user.click(button)

      expect(button).toHaveAttribute('aria-expanded', 'false')
      expect(item).toHaveClass('ams-table-of-contents__item--collapsed')
    })

    it('renders a toggle button only for items with a nested list', () => {
      render(
        <TableOfContents collapsible>
          <TableOfContents.List>
            <TableOfContents.Link href="#a" label="A" />
            <TableOfContents.Link href="#b" label="B">
              <TableOfContents.List>
                <TableOfContents.Link href="#b-1" label="B.1" />
              </TableOfContents.List>
            </TableOfContents.Link>
          </TableOfContents.List>
        </TableOfContents>,
      )

      const buttons = screen.getAllByRole('button')

      expect(buttons).toHaveLength(1)
      expect(buttons[0]).toHaveAccessibleName('Toon submenu van B')
    })

    it('is collapsed by default', () => {
      render(
        <TableOfContents collapsible>
          <TableOfContents.List>
            <TableOfContents.Link href="#a" label="A">
              <TableOfContents.List>
                <TableOfContents.Link href="#a-1" label="A.1" />
              </TableOfContents.List>
            </TableOfContents.Link>
          </TableOfContents.List>
        </TableOfContents>,
      )

      const button = screen.getByRole('button')

      expect(button).toHaveAttribute('aria-expanded', 'false')

      const item = screen.getAllByRole('listitem').find((li) => li.classList.contains('ams-table-of-contents__item'))

      expect(item).toHaveClass('ams-table-of-contents__item--collapsed')
    })

    it('expands nested items when a list has defaultExpanded', () => {
      render(
        <TableOfContents collapsible>
          <TableOfContents.List defaultExpanded>
            <TableOfContents.Link href="#a" label="A">
              <TableOfContents.List>
                <TableOfContents.Link href="#b" label="B">
                  <TableOfContents.List>
                    <TableOfContents.Link href="#b-1" label="B.1" />
                  </TableOfContents.List>
                </TableOfContents.Link>
              </TableOfContents.List>
            </TableOfContents.Link>
          </TableOfContents.List>
        </TableOfContents>,
      )

      const buttons = screen.getAllByRole('button')

      expect(buttons).toHaveLength(2)
      expect(buttons[0]).toHaveAttribute('aria-expanded', 'true')
      expect(buttons[1]).toHaveAttribute('aria-expanded', 'true')
    })

    it('lets a nested list override defaultExpanded', () => {
      render(
        <TableOfContents collapsible>
          <TableOfContents.List defaultExpanded>
            <TableOfContents.Link href="#a" label="A">
              <TableOfContents.List>
                <TableOfContents.Link href="#b" label="B">
                  <TableOfContents.List defaultExpanded={false}>
                    <TableOfContents.Link href="#b-1" label="B.1" />
                  </TableOfContents.List>
                </TableOfContents.Link>
              </TableOfContents.List>
            </TableOfContents.Link>
          </TableOfContents.List>
        </TableOfContents>,
      )

      const buttons = screen.getAllByRole('button')

      expect(buttons).toHaveLength(2)
      expect(buttons[0]).toHaveAttribute('aria-expanded', 'true')
      expect(buttons[1]).toHaveAttribute('aria-expanded', 'false')
    })

    it('reads defaultExpanded of a nested list only on mount', () => {
      const { rerender } = render(
        <TableOfContents collapsible>
          <TableOfContents.List defaultExpanded>
            <TableOfContents.Link href="#a" label="A">
              <TableOfContents.List>
                <TableOfContents.Link href="#b" label="B">
                  <TableOfContents.List>
                    <TableOfContents.Link aria-current="page" href="#b-1" label="B.1" />
                  </TableOfContents.List>
                </TableOfContents.Link>
              </TableOfContents.List>
            </TableOfContents.Link>
          </TableOfContents.List>
        </TableOfContents>,
      )

      let buttons = screen.getAllByRole('button')

      expect(buttons).toHaveLength(2)
      expect(buttons[0]).toHaveAttribute('aria-expanded', 'true')
      expect(buttons[1]).toHaveAttribute('aria-expanded', 'true')

      // The resolved default seeds the state once, on mount. Flipping defaultExpanded afterwards is
      // ignored: use the controlled `expanded` prop to drive the state after mount.
      rerender(
        <TableOfContents collapsible>
          <TableOfContents.List defaultExpanded>
            <TableOfContents.Link href="#a" label="A">
              <TableOfContents.List>
                <TableOfContents.Link href="#b" label="B">
                  <TableOfContents.List defaultExpanded={false}>
                    <TableOfContents.Link aria-current="page" href="#b-1" label="B.1" />
                  </TableOfContents.List>
                </TableOfContents.Link>
              </TableOfContents.List>
            </TableOfContents.Link>
          </TableOfContents.List>
        </TableOfContents>,
      )

      buttons = screen.getAllByRole('button')

      expect(buttons).toHaveLength(2)
      expect(buttons[0]).toHaveAttribute('aria-expanded', 'true')
      expect(buttons[1]).toHaveAttribute('aria-expanded', 'true')
    })

    it('uses defaultExpanded on the direct nested list of a link', () => {
      render(
        <TableOfContents collapsible>
          <TableOfContents.List defaultExpanded>
            <TableOfContents.Link href="#s2" label="S2">
              <TableOfContents.List>
                <TableOfContents.Link href="#s2-2" label="S2.2">
                  <TableOfContents.List defaultExpanded={false}>
                    <TableOfContents.Link aria-current="page" href="#s2-2-1" label="S2.2.1" />
                  </TableOfContents.List>
                </TableOfContents.Link>
              </TableOfContents.List>
            </TableOfContents.Link>
          </TableOfContents.List>
        </TableOfContents>,
      )

      const buttons = screen.getAllByRole('button')

      expect(buttons).toHaveLength(2)
      expect(buttons[0]).toHaveAttribute('aria-expanded', 'true')
      expect(buttons[1]).toHaveAttribute('aria-expanded', 'false')
    })

    it('lets defaultExpanded on a link override the list', () => {
      render(
        <TableOfContents collapsible>
          <TableOfContents.List defaultExpanded>
            <TableOfContents.Link defaultExpanded={false} href="#a" label="A">
              <TableOfContents.List>
                <TableOfContents.Link href="#a-1" label="A.1" />
              </TableOfContents.List>
            </TableOfContents.Link>
          </TableOfContents.List>
        </TableOfContents>,
      )

      const button = screen.getByRole('button')

      expect(button).toHaveAttribute('aria-expanded', 'false')
      expect(button).toHaveAccessibleName('Toon submenu van A')
    })

    it('renders a custom showAccessibleLabel and hideAccessibleLabel', async () => {
      const user = userEvent.setup()

      render(
        <TableOfContents collapsible hideAccessibleLabel="Hide" showAccessibleLabel="Show">
          <TableOfContents.List>
            <TableOfContents.Link href="#a" label="A">
              <TableOfContents.List>
                <TableOfContents.Link href="#a-1" label="A.1" />
              </TableOfContents.List>
            </TableOfContents.Link>
          </TableOfContents.List>
        </TableOfContents>,
      )

      const button = screen.getByRole('button')

      expect(button).toHaveAccessibleName('Show A')

      await user.click(button)

      expect(button).toHaveAccessibleName('Hide A')
    })

    it('links the button to the nested list with aria-controls', () => {
      render(
        <TableOfContents collapsible>
          <TableOfContents.List>
            <TableOfContents.Link defaultExpanded href="#a" label="A">
              <TableOfContents.List>
                <TableOfContents.Link href="#a-1" label="A.1" />
              </TableOfContents.List>
            </TableOfContents.Link>
          </TableOfContents.List>
        </TableOfContents>,
      )

      const button = screen.getByRole('button')
      const panelId = button.getAttribute('aria-controls')
      const lists = screen.getAllByRole('list')
      const nestedList = lists.find((ul) => ul.id === panelId)

      expect(panelId).toBeTruthy()
      expect(nestedList).toBeInTheDocument()
      expect(nestedList).toHaveClass('ams-table-of-contents__list')
    })

    it('keeps a custom id of a nested list for aria-controls', () => {
      render(
        <TableOfContents collapsible>
          <TableOfContents.List>
            <TableOfContents.Link defaultExpanded href="#a" label="A">
              <TableOfContents.List id="custom-panel-id">
                <TableOfContents.Link href="#a-1" label="A.1" />
              </TableOfContents.List>
            </TableOfContents.Link>
          </TableOfContents.List>
        </TableOfContents>,
      )

      const button = screen.getByRole('button')
      const nestedList = document.getElementById('custom-panel-id')

      expect(button).toHaveAttribute('aria-controls', 'custom-panel-id')
      expect(nestedList).toBeInTheDocument()
      expect(nestedList).toHaveClass('ams-table-of-contents__list')
    })

    it('expands when defaultExpanded', () => {
      render(
        <TableOfContents collapsible>
          <TableOfContents.List>
            <TableOfContents.Link defaultExpanded href="#a" label="A">
              <TableOfContents.List>
                <TableOfContents.Link href="#a-1" label="A.1" />
              </TableOfContents.List>
            </TableOfContents.Link>
          </TableOfContents.List>
        </TableOfContents>,
      )

      const button = screen.getByRole('button')

      expect(button).toHaveAttribute('aria-expanded', 'true')
      expect(button).toHaveAccessibleName('Verberg submenu van A')
    })

    it('calls onToggle with the new state when the button is clicked', async () => {
      const user = userEvent.setup()

      const onToggle = vi.fn()

      render(
        <TableOfContents collapsible>
          <TableOfContents.List>
            <TableOfContents.Link href="#a" label="A" onToggle={onToggle}>
              <TableOfContents.List>
                <TableOfContents.Link href="#a-1" label="A.1" />
              </TableOfContents.List>
            </TableOfContents.Link>
          </TableOfContents.List>
        </TableOfContents>,
      )

      const button = screen.getByRole('button')

      await user.click(button)

      expect(onToggle).toHaveBeenCalledTimes(1)
      expect(onToggle).toHaveBeenCalledWith(true)

      await user.click(button)

      expect(onToggle).toHaveBeenLastCalledWith(false)
    })

    it('does not throw without onToggle', async () => {
      const user = userEvent.setup()

      render(
        <TableOfContents collapsible>
          <TableOfContents.List>
            <TableOfContents.Link href="#a" label="A">
              <TableOfContents.List>
                <TableOfContents.Link href="#a-1" label="A.1" />
              </TableOfContents.List>
            </TableOfContents.Link>
          </TableOfContents.List>
        </TableOfContents>,
      )

      const button = screen.getByRole('button')

      await expect(user.click(button)).resolves.toBeUndefined()
    })

    it('moves focus to the toggle button when collapsing hides the focused link', () => {
      render(
        <TableOfContents collapsible>
          <TableOfContents.List>
            <TableOfContents.Link defaultExpanded href="#a" label="A">
              <TableOfContents.List>
                <TableOfContents.Link href="#a-1" label="A.1" />
              </TableOfContents.List>
            </TableOfContents.Link>
          </TableOfContents.List>
        </TableOfContents>,
      )

      const nestedLink = screen.getByRole('link', { name: 'A.1' })
      const button = screen.getByRole('button')

      nestedLink.focus()

      expect(nestedLink).toHaveFocus()

      // Use `fireEvent.click`, which does not focus the button first, mirroring platforms where
      // clicking a button leaves focus in place. Focus then moves to the toggle only because the
      // component restores it before hiding the subtree, which is the behaviour under test.
      // eslint-disable-next-line testing-library/prefer-user-event
      fireEvent.click(button)

      expect(button).toHaveFocus()
    })

    it('keeps the other children of an expandable link', () => {
      render(
        <TableOfContents collapsible>
          <TableOfContents.List>
            <TableOfContents.Link defaultExpanded href="#a" label="A">
              <span>Extra content</span>
              <TableOfContents.List>
                <TableOfContents.Link href="#a-1" label="A.1" />
              </TableOfContents.List>
            </TableOfContents.Link>
          </TableOfContents.List>
        </TableOfContents>,
      )

      expect(screen.getByText('Extra content')).toBeInTheDocument()
    })

    it('moves focus between the toggle buttons with the arrow keys', async () => {
      const user = userEvent.setup()

      render(
        <TableOfContents collapsible>
          <TableOfContents.List>
            <TableOfContents.Link defaultExpanded href="#a" label="A">
              <TableOfContents.List>
                <TableOfContents.Link href="#b" label="B">
                  <TableOfContents.List>
                    <TableOfContents.Link href="#b-1" label="B.1" />
                  </TableOfContents.List>
                </TableOfContents.Link>
              </TableOfContents.List>
            </TableOfContents.Link>
            <TableOfContents.Link href="#c" label="C">
              <TableOfContents.List>
                <TableOfContents.Link href="#c-1" label="C.1" />
              </TableOfContents.List>
            </TableOfContents.Link>
          </TableOfContents.List>
        </TableOfContents>,
      )

      const firstButton = screen.getByRole('button', { name: /Toon submenu van A|Verberg submenu van A/ })
      const lastButton = screen.getByRole('button', { name: /Toon submenu van C/ })

      firstButton.focus()

      expect(firstButton).toHaveFocus()

      await user.keyboard('{ArrowDown}')
      await user.keyboard('{ArrowDown}')

      expect(lastButton).toHaveFocus()

      // Rotating: wraps from last to first
      await user.keyboard('{ArrowDown}')

      expect(firstButton).toHaveFocus()
    })

    it('skips hidden toggle buttons with the arrow keys', async () => {
      const user = userEvent.setup()

      render(
        <TableOfContents collapsible>
          <TableOfContents.List>
            <TableOfContents.Link href="#a" label="A">
              <TableOfContents.List>
                <TableOfContents.Link href="#b" label="B">
                  <TableOfContents.List>
                    <TableOfContents.Link href="#b-1" label="B.1" />
                  </TableOfContents.List>
                </TableOfContents.Link>
              </TableOfContents.List>
            </TableOfContents.Link>
            <TableOfContents.Link href="#c" label="C">
              <TableOfContents.List>
                <TableOfContents.Link href="#c-1" label="C.1" />
              </TableOfContents.List>
            </TableOfContents.Link>
          </TableOfContents.List>
        </TableOfContents>,
      )

      const firstButton = screen.getByRole('button', { name: /Toon submenu van A/ })
      const visibleNextButton = screen.getByRole('button', { name: /Toon submenu van C/ })

      firstButton.focus()
      expect(firstButton).toHaveFocus()

      await user.keyboard('{ArrowDown}')

      expect(visibleNextButton).toHaveFocus()
    })

    it('does not move focus from links with the arrow keys', async () => {
      const user = userEvent.setup()

      render(
        <TableOfContents collapsible>
          <TableOfContents.List>
            <TableOfContents.Link href="#a" label="A">
              <TableOfContents.List>
                <TableOfContents.Link href="#a-1" label="A.1" />
              </TableOfContents.List>
            </TableOfContents.Link>
          </TableOfContents.List>
        </TableOfContents>,
      )

      const link = screen.getByRole('link', { name: 'A' })

      link.focus()
      expect(link).toHaveFocus()

      await user.keyboard('{ArrowDown}')

      expect(link).toHaveFocus()
    })
  })

  it('renders the heading', () => {
    render(<TableOfContents heading="Test heading" />)

    const heading = screen.getByRole('heading')

    expect(heading).toBeInTheDocument()
    expect(heading).toHaveTextContent('Test heading')
  })

  it('renders its children', () => {
    render(
      <TableOfContents>
        <TableOfContents.List />
      </TableOfContents>,
    )

    const testChild = screen.getByRole('list')

    expect(testChild).toBeTruthy()
  })

  it('renders no toggle buttons by default', () => {
    render(
      <TableOfContents>
        <TableOfContents.List>
          <TableOfContents.Link href="#a" label="A">
            <TableOfContents.List>
              <TableOfContents.Link href="#a-1" label="A.1" />
            </TableOfContents.List>
          </TableOfContents.Link>
        </TableOfContents.List>
      </TableOfContents>,
    )

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('labels the navigation with its heading', () => {
    render(
      <TableOfContents heading="Op deze pagina">
        <TableOfContents.List>
          <TableOfContents.Link href="#a" label="A" />
        </TableOfContents.List>
      </TableOfContents>,
    )

    expect(screen.getByRole('navigation')).toHaveAccessibleName('Op deze pagina')
  })

  it('does not render the heading without heading', () => {
    render(<TableOfContents />)

    const heading = screen.queryByRole('heading')

    expect(heading).not.toBeInTheDocument()
  })
})
