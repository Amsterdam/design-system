/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Paragraph, Row } from '@amsterdam/design-system-react'
import { ProgressCircle } from '@amsterdam/design-system-react/src'

import { contrastInverseColorArgType, textSizeArgType } from '#storybook/_common/argTypes'

const meta = {
  title: 'Components/Feedback/Progress Circle',
  component: ProgressCircle,
  args: {
    max: 30,
    value: 12,
  },
  argTypes: {
    color: contrastInverseColorArgType,
    size: textSizeArgType(['small', undefined, 'large']),
  },
  render: (args) => {
    const labelId = ['report-count-label', args.color, args.size].filter(Boolean).join('-')

    return (
      <Row alignVertical="center" gap="small">
        <ProgressCircle {...args} aria-labelledby={labelId} />
        <Paragraph color={args.color === 'inverse' ? 'inverse' : undefined} id={labelId}>
          {`${args.value} van de ${args.max} meldingen afgehandeld`}
        </Paragraph>
      </Row>
    )
  },
} satisfies Meta<typeof ProgressCircle>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const SmallSize: Story = {
  args: {
    size: 'small',
  },
}

export const LargeSize: Story = {
  args: {
    size: 'large',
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
