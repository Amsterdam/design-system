/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Column, Paragraph } from '@amsterdam/design-system-react'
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
