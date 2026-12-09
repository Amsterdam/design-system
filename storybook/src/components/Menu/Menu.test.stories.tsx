/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Grid, Heading, Page, PageHeader } from '@amsterdam/design-system-react'
import SvgPieChartFill from '@amsterdam/design-system-react-icons/src/PieChartFill'
import { Menu } from '@amsterdam/design-system-react/src'
import { BREAKPOINTS } from '@amsterdam/design-system-react/src/common/useViewportHasMinWidth'
import { useId, useState } from 'react'
import { expect, within } from 'storybook/test'

import { default as menuMeta } from './Menu.stories'

const meta = {
  ...menuMeta,
  title: 'Components/Navigation/Menu',
  decorators: [],
  parameters: {
    ...menuMeta.parameters,
    chromatic: {
      modes: {
        narrow: { viewport: 320 },
        medium: { viewport: 880 },
        wide: { viewport: 1440 },
      },
    },
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Menu>

export default meta

type Story = StoryObj<typeof Menu>

export const Test: Story = {
  play: async ({ canvas, step, userEvent }) => {
    await step('Menu', async () => {
      const button = canvas.getByRole('button', { hidden: true })
      const isWideWindow = window.matchMedia(`(min-width: ${BREAKPOINTS.wide})`).matches
      // CSS-hidden landmarks have no accessible name until they are shown.
      const menu = canvas.getByRole('navigation', { hidden: true, name: isWideWindow ? 'Hoofdmenu' : '' })
      const links = within(menu).getAllByRole('link', { hidden: true })

      await step('connects one external Menu to its button', async () => {
        await expect(button).toHaveAttribute('aria-controls', menu.id)
        await expect(button).toHaveAttribute('aria-expanded', 'false')
        await expect(canvas.getAllByRole('navigation', { hidden: true })).toHaveLength(2)
        await expect(links).toHaveLength(5)
      })

      if (isWideWindow) {
        await step('shows the closed Menu as a sidebar and hides its button in wide windows', async () => {
          await expect(button.getClientRects()).toHaveLength(0)
          await expect(menu).toBeVisible()
          await expect(links[0]).toBeVisible()
          await expect(menu.getBoundingClientRect().right).toBeLessThanOrEqual(
            canvas.getByRole('banner').getBoundingClientRect().left,
          )
        })
        return
      }

      await step('opens the Menu with a pointer in narrow and medium windows', async () => {
        await expect(button.getClientRects().length).toBeGreaterThan(0)
        await expect(menu).not.toBeVisible()
        await expect(button).toHaveAccessibleName('Laat navigatiemenu zien')
        await userEvent.click(button)
        await expect(button).toHaveAttribute('aria-expanded', 'true')
        await expect(button).toHaveAccessibleName('Verberg navigatiemenu')
        await expect(menu).toBeVisible()
        await expect(canvas.getByRole('navigation', { hidden: true, name: 'Hoofdmenu' })).toBe(menu)
      })

      await step('keeps the links in the natural tab order', async () => {
        await userEvent.tab()
        await expect(links[0]).toHaveFocus()
        await userEvent.tab({ shift: true })
        await expect(button).toHaveFocus()
      })

      await step('closes the Menu with Enter', async () => {
        await userEvent.keyboard('{Enter}')
        await expect(button).toHaveAttribute('aria-expanded', 'false')
        await expect(button).toHaveAccessibleName('Laat navigatiemenu zien')
        await expect(menu).not.toBeVisible()
      })

      await step('reopens the Menu with Space', async () => {
        await userEvent.keyboard(' ')
        await expect(button).toHaveAttribute('aria-expanded', 'true')
        await expect(button).toHaveAccessibleName('Verberg navigatiemenu')
        await expect(menu).toBeVisible()
      })
    })
  },
  render: (args) => {
    const [open, setOpen] = useState(false)
    const menuId = useId()

    return (
      <Page withMenu>
        <PageHeader
          brandName="Mijn applicatie"
          className="ams-page__area--header"
          menuItems={
            <PageHeader.MenuButton
              aria-controls={menuId}
              aria-expanded={open}
              hideOnWideWindow
              onClick={() => setOpen((value) => !value)}
            />
          }
          navigationLabel="Menu"
        />
        <Menu {...args} className="ams-page__area--menu" id={menuId} inWideWindow open={open}>
          <Menu.Link aria-current="page" href="#dashboard" icon={<SvgPieChartFill />}>
            Dashboard
          </Menu.Link>
          <Menu.Link href="#projecten" icon={<SvgPieChartFill />}>
            Projecten
          </Menu.Link>
          <Menu.Link href="#rapportages" icon={<SvgPieChartFill />}>
            Rapportages
          </Menu.Link>
          <Menu.Link href="#analyses" icon={<SvgPieChartFill />}>
            Analyses
          </Menu.Link>
          <Menu.Link className="hover" href="#instellingen" icon={<SvgPieChartFill />}>
            Instellingen
          </Menu.Link>
        </Menu>
        <Grid as="main" className="ams-page__area--body" paddingVertical="large">
          <Grid.Cell span="all">
            <Heading level={1}>Dashboard</Heading>
          </Grid.Cell>
        </Grid>
      </Page>
    )
  },
  tags: ['!dev', '!autodocs', '!manifest'],
}
