/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { ProgressBar } from '@amsterdam/design-system-react/src'

import { default as progressBarMeta } from './ProgressBar.stories'

const meta = {
  ...progressBarMeta,
  title: 'Components/Feedback/Progress Bar',
} satisfies Meta<typeof ProgressBar>

export default meta

type Story = StoryObj<typeof meta>

export const Test: Story = {
  /*
   * Three values by hand rather than a generated matrix. A Progress Bar has no enum or boolean prop to vary,
   * and its states are its values: an empty bar shows only the track, and a complete one only the fill.
   */
  render: (args) => (
    <>
      <p id="empty">Empty</p>
      <ProgressBar {...args} aria-labelledby="empty" value={0} />
      <p id="partial">Partial</p>
      <ProgressBar {...args} aria-labelledby="partial" />
      <p id="complete">Complete</p>
      <ProgressBar {...args} aria-labelledby="complete" value={args.max} />
    </>
  ),
  tags: ['!dev', '!autodocs', '!manifest'],
}
