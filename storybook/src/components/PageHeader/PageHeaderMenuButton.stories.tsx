/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Menu, Page } from '@amsterdam/design-system-react'
import { SettingsFillIcon } from '@amsterdam/design-system-react-icons'
import { PageHeader } from '@amsterdam/design-system-react/src'
import { useId } from 'react'
import { useArgs } from 'storybook/preview-api'

import { childrenArgType, derivedArgType, disabledArgType } from '#storybook/_common/argTypes'
import { iconArgType } from '#storybook/_common/iconArgTypes'

const meta = {
  title: 'Components/Containers/Page Header',
  component: PageHeader.MenuButton,
  args: {
    'aria-expanded': false,
    hideOnWideWindow: true,
  },
  argTypes: {
    'aria-controls': derivedArgType('The generated id of the external Menu controlled by this button.'),
    'aria-expanded': {
      control: 'boolean',
      description: 'Whether the controlled menu is open.',
    },
    children: childrenArgType('The visible button text.'),
    disabled: disabledArgType,
    icon: {
      ...iconArgType(),
      control: {
        labels: { undefined: 'default icon' },
        type: 'select',
      },
    },
    onClick: { action: 'toggled' },
  },
  parameters: {
    layout: 'fullscreen',
    themes: { options: ['Compact', 'Compact Lo-fi'] },
  },
  render: (args) => {
    const [, updateArgs] = useArgs()
    const menuId = useId()

    return (
      <Page withMenu>
        <PageHeader
          brandName="Mijn applicatie"
          className="ams-page__area--header"
          menuItems={
            <PageHeader.MenuButton
              {...args}
              aria-controls={menuId}
              onClick={(event) => {
                updateArgs({ 'aria-expanded': !args['aria-expanded'] })
                args.onClick?.(event)
              }}
            />
          }
          navigationLabel="Menu"
        />
        <Menu className="ams-page__area--menu" id={menuId} inWideWindow open={args['aria-expanded'] === true}>
          <Menu.Link href="#instellingen" icon={SettingsFillIcon}>
            Instellingen
          </Menu.Link>
        </Menu>
      </Page>
    )
  },
  tags: ['!manifest'],
} satisfies Meta<typeof PageHeader.MenuButton>

export default meta

type Story = StoryObj<typeof meta>

export const MenuButton: Story = {}
