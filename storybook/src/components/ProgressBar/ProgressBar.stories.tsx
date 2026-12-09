/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Column, Heading, Paragraph, Table } from '@amsterdam/design-system-react'
import { ProgressBar } from '@amsterdam/design-system-react/src'

import { contrastInverseColorArgType } from '#storybook/_common/argTypes'

const meta = {
  title: 'Components/Feedback/Progress Bar',
  component: ProgressBar,
  args: {
    max: 30,
    value: 12,
  },
  argTypes: {
    color: contrastInverseColorArgType,
  },
  render: (args) => {
    const labelId = args.color ? `report-count-label-${args.color}` : 'report-count-label'

    return (
      <Column gap="x-small">
        <Paragraph color={args.color === 'inverse' ? 'inverse' : undefined} id={labelId}>
          {`${args.value} van de ${args.max} meldingen afgehandeld`}
        </Paragraph>
        <ProgressBar {...args} aria-labelledby={labelId} />
      </Column>
    )
  },
} satisfies Meta<typeof ProgressBar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const ContrastColour: Story = {
  args: {
    color: 'contrast',
  },
}

export const InverseColour: Story = {
  args: {
    color: 'inverse',
  },
}

export const InATable: Story = {
  argTypes: {
    accessibleName: { control: false },
    max: { control: false },
    value: { control: false },
  },
  render: ({ color }) => (
    <Table>
      <Table.Caption>
        <Heading level={3}>Meldingen deze week</Heading>
      </Table.Caption>
      <Table.Header>
        <Table.Row>
          <Table.HeaderCell>Stadsdeel</Table.HeaderCell>
          <Table.HeaderCell align="end">Afgehandeld</Table.HeaderCell>
          <Table.HeaderCell>Voortgang</Table.HeaderCell>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.HeaderCell scope="row">Centrum</Table.HeaderCell>
          <Table.Cell align="end">12 van 30</Table.Cell>
          <Table.Cell alignVertical="center">
            <ProgressBar accessibleName="12 van de 30 meldingen afgehandeld" color={color} max={30} value={12} />
          </Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.HeaderCell scope="row">Noord</Table.HeaderCell>
          <Table.Cell align="end">41 van 48</Table.Cell>
          <Table.Cell alignVertical="center">
            <ProgressBar accessibleName="41 van de 48 meldingen afgehandeld" color={color} max={48} value={41} />
          </Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.HeaderCell scope="row">Zuidoost</Table.HeaderCell>
          <Table.Cell align="end">17 van 17</Table.Cell>
          <Table.Cell alignVertical="center">
            <ProgressBar accessibleName="17 van de 17 meldingen afgehandeld" color={color} max={17} value={17} />
          </Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
}
