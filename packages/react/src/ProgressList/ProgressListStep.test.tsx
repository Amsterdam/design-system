/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { ProgressList } from './ProgressList'

describe('ProgressList.Step', () => {
  it('renders', () => {
    render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="Test Step">Content</ProgressList.Step>
      </ProgressList>,
    )

    const step = screen.getByRole('listitem')

    expect(step).toBeInTheDocument()
    expect(step).toBeVisible()
  })

  it('renders the design system class name', () => {
    render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="Test Step">Content</ProgressList.Step>
      </ProgressList>,
    )

    const step = screen.getByRole('listitem')

    expect(step).toHaveClass('ams-progress-list__step')
  })

  it('renders an extra class name', () => {
    render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step className="extra" heading="Test Step">
          Content
        </ProgressList.Step>
      </ProgressList>,
    )

    const step = screen.getByRole('listitem')

    expect(step).toHaveClass('ams-progress-list__step extra')
  })

  it('forwards the ref', () => {
    const ref = createRef<HTMLLIElement>()

    render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="Test Step" ref={ref}>
          Content
        </ProgressList.Step>
      </ProgressList>,
    )

    const step = screen.getByRole('listitem')

    expect(ref.current).toBe(step)
  })

  it('passes additional props', () => {
    render(<ProgressList.Step aria-hidden="false" data-test="data-test" heading="test step" id="id" />)

    const component = screen.getByRole('listitem')

    expect(component).toHaveAttribute('aria-hidden', 'false')
    expect(component).toHaveAttribute('id', 'id')
    expect(component).toHaveAttribute('data-test', 'data-test')
  })

  it('renders no hasSubsteps class name by default', () => {
    render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="Test Step">Content</ProgressList.Step>
      </ProgressList>,
    )

    const step = screen.getByRole('listitem')

    expect(step).not.toHaveClass('ams-progress-list__step--has-substeps')
  })

  it('renders the completed class name without aria-current for status ‘completed’', () => {
    render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="Test Step" status="completed">
          Content
        </ProgressList.Step>
      </ProgressList>,
    )

    const step = screen.getByRole('listitem')

    expect(step).toHaveClass('ams-progress-list__step--completed')
    expect(step).not.toHaveAttribute('aria-current')
  })

  it('sets aria-current and the current class name for status ‘current’', () => {
    render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="Test Step" status="current">
          Content
        </ProgressList.Step>
      </ProgressList>,
    )

    const step = screen.getByRole('listitem')

    expect(step).toHaveAttribute('aria-current', 'step')
    expect(step).toHaveClass('ams-progress-list__step--current')
  })

  it('renders the class name when hasSubsteps', () => {
    render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step hasSubsteps heading="Test Step">
          Content
        </ProgressList.Step>
      </ProgressList>,
    )

    const step = screen.getByRole('listitem')

    expect(step).toHaveClass('ams-progress-list__step--has-substeps')
  })

  describe('when collapsible', () => {
    it('renders the collapsed class name when collapsed', () => {
      render(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step heading="Test Step" status="completed">
            Content
          </ProgressList.Step>
        </ProgressList>,
      )

      const step = screen.getByRole('listitem')

      expect(step).toHaveClass('ams-progress-list__step--collapsed')
    })

    it('renders no collapsed class name when expanded', () => {
      render(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step heading="Test Step">Content</ProgressList.Step>
        </ProgressList>,
      )

      const step = screen.getByRole('listitem')

      expect(step).not.toHaveClass('ams-progress-list__step--collapsed')
    })

    it('does not collapse for status ‘current’', () => {
      render(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step heading="Test Step" status="current">
            Content
          </ProgressList.Step>
        </ProgressList>,
      )

      const step = screen.getByRole('listitem')

      expect(step).not.toHaveClass('ams-progress-list__step--collapsed')
    })

    it('expands a completed step when defaultExpanded', () => {
      render(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step defaultExpanded heading="Test Step" status="completed">
            Content
          </ProgressList.Step>
        </ProgressList>,
      )

      const step = screen.getByRole('listitem')

      expect(step).not.toHaveClass('ams-progress-list__step--collapsed')
    })

    it('removes the collapsed class name when the button is clicked', async () => {
      const user = userEvent.setup()

      render(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step heading="Test Step" status="completed">
            Content
          </ProgressList.Step>
        </ProgressList>,
      )

      const step = screen.getByRole('listitem')
      const button = screen.getByRole('button', { name: /Test Step/ })

      expect(step).toHaveClass('ams-progress-list__step--collapsed')

      await user.click(button)

      expect(step).not.toHaveClass('ams-progress-list__step--collapsed')
    })

    it('toggles collapsed when the button is clicked', async () => {
      const user = userEvent.setup()

      render(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step heading="Test Step" status="completed">
            Content
          </ProgressList.Step>
        </ProgressList>,
      )

      const step = screen.getByRole('listitem')
      const button = screen.getByRole('button', { name: /Test Step/ })

      expect(step).toHaveClass('ams-progress-list__step--collapsed')

      await user.click(button)

      expect(step).not.toHaveClass('ams-progress-list__step--collapsed')

      await user.click(button)

      expect(step).toHaveClass('ams-progress-list__step--collapsed')
    })

    it('sets aria-expanded on the button', async () => {
      const user = userEvent.setup()

      render(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step heading="Test Step" status="completed">
            Content
          </ProgressList.Step>
        </ProgressList>,
      )

      const button = screen.getByRole('button', { name: /Test Step/ })

      expect(button).toHaveAttribute('aria-expanded', 'false')

      await user.click(button)

      expect(button).toHaveAttribute('aria-expanded', 'true')
    })

    it('links the button to the panel with aria-controls', () => {
      const { container } = render(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step heading="Test Step">Content</ProgressList.Step>
        </ProgressList>,
      )

      const button = screen.getByRole('button', { name: /Test Step/ })
      const panelId = button.getAttribute('aria-controls')
      const panel = container.querySelector(`[id="${panelId}"]`)

      expect(panelId).toBeTruthy()
      expect(panel).toBeInTheDocument()
      expect(panel).toHaveClass('ams-progress-list__panel')
    })

    it('expands when expanded, even for status ‘completed’', () => {
      render(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step expanded heading="Test Step" status="completed">
            Content
          </ProgressList.Step>
        </ProgressList>,
      )

      const step = screen.getByRole('listitem')

      expect(step).not.toHaveClass('ams-progress-list__step--collapsed')
    })

    it('collapses when defaultExpanded is false', () => {
      render(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step defaultExpanded={false} heading="Test Step">
            Content
          </ProgressList.Step>
        </ProgressList>,
      )

      const step = screen.getByRole('listitem')

      expect(step).toHaveClass('ams-progress-list__step--collapsed')
    })

    it('collapses when expanded is false', () => {
      render(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step expanded={false} heading="Test Step">
            Content
          </ProgressList.Step>
        </ProgressList>,
      )

      const step = screen.getByRole('listitem')

      expect(step).toHaveClass('ams-progress-list__step--collapsed')
    })

    it('does not toggle itself when controlled', async () => {
      const user = userEvent.setup()

      render(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step expanded={false} heading="Test Step">
            Content
          </ProgressList.Step>
        </ProgressList>,
      )

      const step = screen.getByRole('listitem')
      const button = screen.getByRole('button', { name: /Test Step/ })

      expect(step).toHaveClass('ams-progress-list__step--collapsed')

      await user.click(button)

      expect(step).toHaveClass('ams-progress-list__step--collapsed')
    })

    it('calls onToggle when controlled', async () => {
      const user = userEvent.setup()

      const onToggle = vi.fn()

      render(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step expanded={false} heading="Test Step" onToggle={onToggle}>
            Content
          </ProgressList.Step>
        </ProgressList>,
      )

      const button = screen.getByRole('button', { name: /Test Step/ })

      await user.click(button)

      // onToggle receives the desired next expanded state (true = expand).
      // The step stays collapsed because the controlled prop hasn't changed.
      expect(onToggle).toHaveBeenCalledTimes(1)
      expect(onToggle).toHaveBeenCalledWith(true)
      expect(screen.getByRole('listitem')).toHaveClass('ams-progress-list__step--collapsed')
    })

    it('ignores defaultExpanded when expanded is set', () => {
      render(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step defaultExpanded expanded={false} heading="Test Step">
            Content
          </ProgressList.Step>
        </ProgressList>,
      )

      expect(screen.getByRole('listitem')).toHaveClass('ams-progress-list__step--collapsed')
    })

    it('follows changes to expanded', () => {
      const { rerender } = render(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step expanded={false} heading="Test Step">
            Content
          </ProgressList.Step>
        </ProgressList>,
      )

      const step = screen.getByRole('listitem')

      expect(step).toHaveClass('ams-progress-list__step--collapsed')

      rerender(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step expanded heading="Test Step">
            Content
          </ProgressList.Step>
        </ProgressList>,
      )

      expect(step).not.toHaveClass('ams-progress-list__step--collapsed')
    })

    it('calls onToggle with the new state when the button is clicked', async () => {
      const user = userEvent.setup()

      const onToggle = vi.fn()

      render(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step heading="Test Step" onToggle={onToggle} status="completed">
            Content
          </ProgressList.Step>
        </ProgressList>,
      )

      const button = screen.getByRole('button', { name: /Test Step/ })

      await user.click(button)

      expect(onToggle).toHaveBeenCalledTimes(1)
      expect(onToggle).toHaveBeenCalledWith(true)

      await user.click(button)

      expect(onToggle).toHaveBeenCalledTimes(2)
      expect(onToggle).toHaveBeenLastCalledWith(false)
    })

    it('does not throw without onToggle', async () => {
      const user = userEvent.setup()

      render(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step heading="Test Step">Content</ProgressList.Step>
        </ProgressList>,
      )

      const button = screen.getByRole('button', { name: /Test Step/ })

      await expect(user.click(button)).resolves.toBeUndefined()
    })

    it('renders a button in the heading', () => {
      render(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step heading="Test Step">Content</ProgressList.Step>
        </ProgressList>,
      )

      const button = screen.getByRole('button', { name: /Test Step/ })

      expect(button).toBeInTheDocument()
      expect(button).toHaveClass('ams-progress-list__button')
    })

    it('renders a chevron icon in the button', () => {
      render(
        <ProgressList collapsible headingLevel={3}>
          <ProgressList.Step heading="Test Step">Content</ProgressList.Step>
        </ProgressList>,
      )

      const button = screen.getByRole('button', { name: /Test Step/ })
      const icon = button.querySelector('svg')

      expect(icon).toBeInTheDocument()
    })

    describe('collapsed and defaultCollapsed', () => {
      it('supports the deprecated collapsed prop', () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})

        render(
          <ProgressList collapsible headingLevel={3}>
            <ProgressList.Step collapsed heading="Test Step">
              Content
            </ProgressList.Step>
          </ProgressList>,
        )

        expect(screen.getByRole('listitem')).toHaveClass('ams-progress-list__step--collapsed')

        warn.mockRestore()
      })

      it('supports the deprecated defaultCollapsed prop', () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})

        render(
          <ProgressList collapsible headingLevel={3}>
            <ProgressList.Step defaultCollapsed heading="Test Step">
              Content
            </ProgressList.Step>
          </ProgressList>,
        )

        expect(screen.getByRole('listitem')).toHaveClass('ams-progress-list__step--collapsed')

        warn.mockRestore()
      })

      it('prefers expanded over collapsed', () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})

        render(
          <ProgressList collapsible headingLevel={3}>
            <ProgressList.Step collapsed expanded heading="Test Step">
              Content
            </ProgressList.Step>
          </ProgressList>,
        )

        expect(screen.getByRole('listitem')).not.toHaveClass('ams-progress-list__step--collapsed')

        warn.mockRestore()
      })

      it('prefers defaultExpanded over defaultCollapsed', () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})

        render(
          <ProgressList collapsible headingLevel={3}>
            <ProgressList.Step defaultCollapsed defaultExpanded heading="Test Step">
              Content
            </ProgressList.Step>
          </ProgressList>,
        )

        expect(screen.getByRole('listitem')).not.toHaveClass('ams-progress-list__step--collapsed')

        warn.mockRestore()
      })

      it('warns only once for collapsed across rerenders', () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})

        const { rerender } = render(
          <ProgressList collapsible headingLevel={3}>
            <ProgressList.Step collapsed heading="Test Step">
              Content
            </ProgressList.Step>
          </ProgressList>,
        )

        expect(warn).toHaveBeenCalledWith(expect.stringContaining('`collapsed`'))
        expect(warn).toHaveBeenCalledTimes(1)

        rerender(
          <ProgressList collapsible headingLevel={3}>
            <ProgressList.Step collapsed={false} heading="Test Step">
              Content
            </ProgressList.Step>
          </ProgressList>,
        )

        expect(warn).toHaveBeenCalledTimes(1)

        warn.mockRestore()
      })

      it('warns when defaultCollapsed is used', () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})

        render(
          <ProgressList collapsible headingLevel={3}>
            <ProgressList.Step defaultCollapsed heading="Test Step">
              Content
            </ProgressList.Step>
          </ProgressList>,
        )

        expect(warn).toHaveBeenCalledWith(expect.stringContaining('`defaultCollapsed`'))
        expect(warn).toHaveBeenCalledTimes(1)

        warn.mockRestore()
      })

      it('does not warn without the deprecated props', () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})

        render(
          <ProgressList collapsible headingLevel={3}>
            <ProgressList.Step defaultExpanded={false} heading="Test Step">
              Content
            </ProgressList.Step>
          </ProgressList>,
        )

        expect(warn).not.toHaveBeenCalled()

        warn.mockRestore()
      })
    })
  })

  it('renders the heading', () => {
    render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="My Step Heading">Content</ProgressList.Step>
      </ProgressList>,
    )

    const heading = screen.getByRole('heading', { level: 3, name: 'My Step Heading' })

    expect(heading).toBeInTheDocument()
    expect(heading).toHaveClass('ams-progress-list__heading')
  })

  it('renders the marker', () => {
    const { container } = render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="Test Step">Content</ProgressList.Step>
      </ProgressList>,
    )

    const marker = container.querySelector('.ams-progress-list__marker')

    expect(marker).toBeInTheDocument()
  })

  it('renders the connector', () => {
    const { container } = render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="Test Step">Content</ProgressList.Step>
      </ProgressList>,
    )

    const connector = container.querySelector('.ams-progress-list__connector')

    expect(connector).toBeInTheDocument()
  })

  it('renders its children in the panel', () => {
    const { container } = render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="Test Step">
          <span>Inner child</span>
        </ProgressList.Step>
      </ProgressList>,
    )

    const panel = container.querySelector('.ams-progress-list__panel')

    expect(panel).toBeInTheDocument()
    expect(panel).toContainElement(screen.getByText('Inner child'))
  })

  it('ignores defaultExpanded unless collapsible', () => {
    render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step defaultExpanded={false} heading="Test Step">
          Content
        </ProgressList.Step>
      </ProgressList>,
    )

    const step = screen.getByRole('listitem')

    expect(step).not.toHaveClass('ams-progress-list__step--collapsed')
  })

  it('renders no chevron icon by default', () => {
    const { container } = render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="Test Step">Content</ProgressList.Step>
      </ProgressList>,
    )

    const heading = screen.getByRole('heading', { name: /Test Step/i })

    expect(heading).toBeInTheDocument()

    const icon = container.querySelector('.ams-progress-list__heading .ams-progress-list__icon')

    expect(icon).not.toBeInTheDocument()
  })

  it('shows its content by default, even when completed', () => {
    render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="Test Step" status="completed">
          Content
        </ProgressList.Step>
      </ProgressList>,
    )

    const step = screen.getByRole('listitem')

    expect(step).not.toHaveClass('ams-progress-list__step--collapsed')
  })

  it('renders the arrow icon only for status ‘current’', () => {
    const { container: currentContainer } = render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="Current" status="current">
          Content
        </ProgressList.Step>
      </ProgressList>,
    )

    const currentMarkerShape = currentContainer.querySelector('.ams-progress-list__marker-shape')

    expect(currentMarkerShape?.querySelector('svg')).toBeInTheDocument()

    const { container: nonCurrentContainer } = render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="Not current">Content</ProgressList.Step>
      </ProgressList>,
    )

    const nonCurrentMarkerShape = nonCurrentContainer.querySelector('.ams-progress-list__marker-shape')

    expect(nonCurrentMarkerShape?.querySelector('svg')).not.toBeInTheDocument()
  })

  it('renders substep markers in the panel', () => {
    const { container } = render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step hasSubsteps heading="Test Step" status="current">
          <ProgressList.Substeps>
            <ProgressList.Substep>Substep one</ProgressList.Substep>
            <ProgressList.Substep>Substep two</ProgressList.Substep>
          </ProgressList.Substeps>
        </ProgressList.Step>
      </ProgressList>,
    )

    const step = container.querySelector('.ams-progress-list__step')
    const substepMarkers = container.querySelectorAll('.ams-progress-list-substeps__marker')

    expect(step).not.toHaveClass('ams-progress-list__step--collapsed')
    expect(substepMarkers).toHaveLength(2)
    substepMarkers.forEach((marker) => expect(marker).toBeInTheDocument())
  })

  it('does not render a button by default', () => {
    render(
      <ProgressList headingLevel={3}>
        <ProgressList.Step heading="Test Step">Content</ProgressList.Step>
      </ProgressList>,
    )

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Test Step' })).toBeInTheDocument()
  })
})
