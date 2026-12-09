/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { ProgressBar } from '@amsterdam/design-system-react/src'

import { renderComponentVariants } from '#storybook/_common/renderComponentVariants'

import { default as progressBarMeta } from './ProgressBar.stories'

const meta = {
  ...progressBarMeta,
  title: 'Components/Feedback/Progress Bar',
} satisfies Meta<typeof ProgressBar>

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
  render: (args, context) => renderComponentVariants(ProgressBar, { args }, context),
  tags: ['!dev', '!autodocs', '!manifest'],
}
