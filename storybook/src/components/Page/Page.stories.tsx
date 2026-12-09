/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Grid, Heading, Menu, PageFooter, PageHeader, Paragraph, SkipLink } from '@amsterdam/design-system-react'
import { SettingsFillIcon } from '@amsterdam/design-system-react-icons'
import { Page } from '@amsterdam/design-system-react/src'
import { useId, useState } from 'react'

import { derivedArgType } from '#storybook/_common/argTypes'

const meta = {
  title: 'Components/Containers/Page',
  component: Page,
  argTypes: {
    withMenu: derivedArgType(
      'This prop updates automatically to prevent an invalid appearance: a Menu can only be used in Compact Mode.',
    ),
  },
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Page>

export default meta

type Story = StoryObj<typeof meta>

const PageBody = () => (
  <Grid paddingVertical="x-large">
    <Grid.Cell span="all">
      <Heading level={1}>Page Body</Heading>
    </Grid.Cell>
  </Grid>
)

export const Default: Story = {
  args: {
    children: [
      <PageHeader brandName="Page Header" key="header" noMenuButtonOnWideWindow />,
      <main id="inhoud" key="main">
        <PageBody />
      </main>,
      <PageFooter key="footer">
        <PageFooter.Spotlight>
          <Grid paddingVertical="x-large">
            <Grid.Cell appearance="transparent" span="all">
              <Paragraph color="inverse">Page Footer</Paragraph>
            </Grid.Cell>
          </Grid>
        </PageFooter.Spotlight>
        <PageFooter.Menu>
          <PageFooter.MenuLink href="/">Page Footer Menu</PageFooter.MenuLink>
        </PageFooter.Menu>
      </PageFooter>,
    ],
  },
}

export const WithMenu: Story = {
  args: {
    children: <PageBody />,
    withMenu: true,
  },
  parameters: {
    // A Menu should only be used in Compact Mode. These options limit the theme toolbar to Compact Mode
    // and its Lo-fi variant.
    themes: { options: ['Compact', 'Compact Lo-fi'] },
  },
  render: ({ children, ...args }) => {
    const [menuOpen, setMenuOpen] = useState(false)
    const menuId = useId()

    return (
      <Page {...args}>
        <SkipLink className="ams-page__area--skip-link" href="#inhoud">
          Direct naar inhoud
        </SkipLink>
        <PageHeader
          brandName="Page Header"
          className="ams-page__area--header"
          menuItems={
            <PageHeader.MenuButton
              aria-controls={menuId}
              aria-expanded={menuOpen}
              hideOnWideWindow
              onClick={() => setMenuOpen((open) => !open)}
            />
          }
          navigationLabel="Menu"
        />
        <Menu className="ams-page__area--menu" id={menuId} inWideWindow open={menuOpen}>
          <Menu.Link href="#" icon={<SettingsFillIcon />}>
            Instellingen
          </Menu.Link>
        </Menu>
        <main className="ams-page__area--body" id="inhoud">
          {children}
        </main>
        <PageFooter className="ams-page__area--footer">
          <PageFooter.Menu>
            <PageFooter.MenuLink href="/">Page Footer Menu</PageFooter.MenuLink>
          </PageFooter.Menu>
        </PageFooter>
      </Page>
    )
  },
}
