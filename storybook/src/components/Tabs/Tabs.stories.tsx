/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Paragraph } from '@amsterdam/design-system-react'
import { DocumentIcon, EuroIcon, MegaphoneIcon, PersonIcon } from '@amsterdam/design-system-react-icons'
import { Tabs } from '@amsterdam/design-system-react/src'

import { maximiseInlineSize } from '#storybook/_common/decorators'

const meta = {
  title: 'Components/Containers/Tabs',
  component: Tabs,
  argTypes: {
    onTabChange: {
      action: 'changed',
    },
  },
  subcomponents: {
    'Tabs.Button': Tabs.Button,
    'Tabs.Panel': Tabs.Panel,
  },
} satisfies Meta<typeof Tabs>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: [
      <Tabs.List key="list">
        <Tabs.Button aria-controls="west">West</Tabs.Button>
        <Tabs.Button aria-controls="centrum">Centrum</Tabs.Button>
        <Tabs.Button aria-controls="oost">Oost</Tabs.Button>
      </Tabs.List>,
      <Tabs.Panel id="west" key="west">
        <Paragraph>
          Bos en Lommerplein 250
          <br />
          1055 EK Amsterdam
        </Paragraph>
      </Tabs.Panel>,
      <Tabs.Panel id="centrum" key="centrum">
        <Paragraph>
          Amstel 1
          <br />
          1011 PN Amsterdam
        </Paragraph>
      </Tabs.Panel>,
      <Tabs.Panel id="oost" key="oost">
        <Paragraph>
          Oranje-Vrijstaatplein 2<br />
          1093 NG Amsterdam
        </Paragraph>
      </Tabs.Panel>,
    ],
  },
  decorators: [maximiseInlineSize('24rem')],
}

const tabsWithIcons = [
  { icon: PersonIcon, id: 'gegevens', label: 'Gegevens' },
  { icon: EuroIcon, id: 'aanslagen', label: 'Aanslagen' },
  { icon: DocumentIcon, id: 'documenten', label: 'Documenten' },
  { icon: MegaphoneIcon, id: 'acties', label: 'Acties' },
]

export const WithIcons: Story = {
  parameters: {
    docs: {
      source: {
        code: `<Tabs>
  <Tabs.List>
    <Tabs.Button aria-controls="gegevens" icon={PersonIcon}>Gegevens</Tabs.Button>
    <Tabs.Button aria-controls="aanslagen" icon={EuroIcon}>Aanslagen</Tabs.Button>
    <Tabs.Button aria-controls="documenten" icon={DocumentIcon}>Documenten</Tabs.Button>
    <Tabs.Button aria-controls="acties" icon={MegaphoneIcon}>Acties</Tabs.Button>
  </Tabs.List>
  <Tabs.Panel id="gegevens">...</Tabs.Panel>
  <Tabs.Panel id="aanslagen">...</Tabs.Panel>
  <Tabs.Panel id="documenten">...</Tabs.Panel>
  <Tabs.Panel id="acties">...</Tabs.Panel>
</Tabs>`,
        language: 'tsx',
      },
    },
  },
  render: (args) => (
    <Tabs {...args}>
      <Tabs.List>
        {tabsWithIcons.map(({ icon, id, label }) => (
          <Tabs.Button aria-controls={id} icon={icon} key={id}>
            {label}
          </Tabs.Button>
        ))}
      </Tabs.List>
      {tabsWithIcons.map(({ id, label }) => (
        <Tabs.Panel id={id} key={id}>
          <Paragraph>{label}</Paragraph>
        </Tabs.Panel>
      ))}
    </Tabs>
  ),
}

export const WithBadges: Story = {
  render: (args) => (
    <Tabs {...args}>
      <Tabs.List>
        <Tabs.Button aria-controls="gegevens">Gegevens</Tabs.Button>
        <Tabs.Button aria-controls="documenten" badge={{ color: 'red', label: 3 }} icon={DocumentIcon}>
          Documenten
        </Tabs.Button>
        <Tabs.Button aria-controls="acties" badge={{ label: 'Nieuw' }}>
          Acties
        </Tabs.Button>
      </Tabs.List>
      <Tabs.Panel id="gegevens">
        <Paragraph>Uw gegevens</Paragraph>
      </Tabs.Panel>
      <Tabs.Panel id="documenten">
        <Paragraph>Uw documenten</Paragraph>
      </Tabs.Panel>
      <Tabs.Panel id="acties">
        <Paragraph>Uw acties</Paragraph>
      </Tabs.Panel>
    </Tabs>
  ),
}
