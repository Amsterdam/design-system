/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { ProgressBar } from '@amsterdam/design-system-react/src'

import { contrastInverseColorArgType } from '#storybook/_common/argTypes'

const meta = {
  title: 'Components/Feedback/Progress Bar',
  component: ProgressBar,
  args: {
    max: 10,
    text: '4 van de 10 stappen',
    value: 4,
  },
  argTypes: {
    color: contrastInverseColorArgType,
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
