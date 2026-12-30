import type { Meta, StoryObj } from '@storybook/react-vite'

import { IconGallery } from './IconGallery'

const meta = {
  title: 'Brand/Assets/Icons',
  component: IconGallery,
  parameters: {
    docs: {
      toc: false,
    },
  },
} satisfies Meta<typeof IconGallery>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  tags: ['!autodocs', '!dev'],
}
