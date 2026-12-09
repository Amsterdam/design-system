/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Grid } from '@amsterdam/design-system-react'
import {
  BarChartFillIcon,
  DocumentsFillIcon,
  FolderFillIcon,
  PieChartFillIcon,
  SettingsFillIcon,
} from '@amsterdam/design-system-react-icons'
import { Menu } from '@amsterdam/design-system-react/src'
import { useState } from 'react'

const menuItems = [
  {
    href: '#dashboard',
    icon: <PieChartFillIcon />,
    text: 'Dashboard',
  },
  {
    href: '#projecten',
    icon: <FolderFillIcon />,
    text: 'Projecten',
  },
  {
    href: '#rapportage',
    icon: <DocumentsFillIcon />,
    text: 'Rapportages',
  },
  {
    href: '#analyses',
    icon: <BarChartFillIcon />,
    text: 'Analyses',
  },
  {
    href: '#instellingen',
    icon: <SettingsFillIcon />,
    text: 'Instellingen',
  },
]

const meta = {
  title: 'Components/Navigation/Menu',
  component: Menu,
  args: {
    inWideWindow: true,
    open: true,
  },
  decorators: [
    (Story) => (
      <Grid>
        <Grid.Cell span="all">
          <Story />
        </Grid.Cell>
      </Grid>
    ),
  ],
  parameters: {
    themes: {
      options: ['Compact', 'Compact Lo-fi'],
    },
  },
  subcomponents: {
    'Menu.Link': Menu.Link,
  },
} satisfies Meta<typeof Menu>

export default meta

type Story = StoryObj<typeof meta>

export const Default = {
  render: (args) => {
    const [current, setCurrent] = useState(menuItems[0].text)

    return (
      <Menu {...args}>
        {menuItems.map(({ text, ...restProps }) => (
          <Menu.Link
            {...restProps}
            aria-current={current === text ? 'page' : undefined}
            key={text}
            onClick={(event) => {
              event.preventDefault()
              setCurrent(text)
            }}
          >
            {text}
          </Menu.Link>
        ))}
      </Menu>
    )
  },
} satisfies Story
