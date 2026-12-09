/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { ProgressCircle } from '@amsterdam/design-system-react/src'

import { renderComponentVariants } from '#storybook/_common/renderComponentVariants'

import { default as progressCircleMeta } from './ProgressCircle.stories'

const meta = {
  ...progressCircleMeta,
  title: 'Components/Feedback/Progress Circle',
} satisfies Meta<typeof ProgressCircle>

export default meta

type Story = StoryObj<typeof meta>

export const Test: Story = {
  args: {
    'aria-labelledby': 'report-count-label',
  },
  decorators: [
    (Story) => (
      <>
        <p id="report-count-label">12 van de 30 meldingen afgehandeld</p>
        <Story />
      </>
    ),
  ],
  render: (args, context) => renderComponentVariants(ProgressCircle, { args }, context),
  tags: ['!dev', '!autodocs', '!manifest'],
}
