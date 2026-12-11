/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Paragraph, Spinner } from '@amsterdam/design-system-react/src'

import { contrastInverseColorArgType } from '#storybook/_common/argTypes'

const meta = {
  title: 'Components/Feedback/Spinner',
  component: Spinner,
  argTypes: {
    color: contrastInverseColorArgType,
  },
} satisfies Meta<typeof Spinner>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Square: Story = {
  args: {
    square: true,
  },
}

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

export const WithText: Story = {
  args: {
    square: true,
  },
  render: (args) => (
    <Paragraph color={args.color === 'inverse' ? 'inverse' : undefined}>
      Uw aanvraag wordt verwerkt <Spinner {...args} />
    </Paragraph>
  ),
}
