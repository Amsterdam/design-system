/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Paragraph, Spinner } from '@amsterdam/design-system-react/src'

const meta = {
  title: 'Components/Feedback/Spinner',
  component: Spinner,
} satisfies Meta<typeof Spinner>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithText: Story = {
  render: () => (
    <Paragraph>
      Uw aanvraag wordt verwerkt <Spinner />
    </Paragraph>
  ),
}
