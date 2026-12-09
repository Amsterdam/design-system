/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Table } from '@amsterdam/design-system-react/src'

import { childrenArgType } from '#storybook/_common/argTypes'

const meta = {
  title: 'Components/Containers/Table',
  component: Table.Cell,
  argTypes: {
    align: {
      control: {
        labels: { undefined: 'start (default)' },
        type: 'radio',
      },
      options: [undefined, 'center', 'end'],
    },
    alignVertical: {
      control: {
        labels: { undefined: 'start (default)' },
        type: 'radio',
      },
      options: [undefined, 'center', 'end'],
    },
    children: childrenArgType('The content of the cell.'),
  },
  decorators: [
    (Story) => (
      <Table style={{ minInlineSize: '16rem' }}>
        <Table.Body>
          <Table.Row>
            <Story />
          </Table.Row>
        </Table.Body>
      </Table>
    ),
  ],
  tags: ['!manifest'],
} satisfies Meta<typeof Table.Cell>

export default meta

type Story = StoryObj<typeof meta>

export const Cell: Story = {
  args: {
    children: '€ 77,85',
  },
}
