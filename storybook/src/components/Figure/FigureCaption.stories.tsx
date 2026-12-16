/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Image } from '@amsterdam/design-system-react'
import { Figure } from '@amsterdam/design-system-react/src'

import { childrenArgType, inverseColorArgType } from '#storybook/_common/argTypes'
import { maximiseInlineSize } from '#storybook/_common/decorators'
import { exampleCaption } from '#storybook/_common/exampleContent'

const meta = {
  title: 'Components/Media/Figure',
  component: Figure.Caption,
  argTypes: {
    children: childrenArgType('The text for the caption.'),
    color: inverseColorArgType,
  },
  render: ({ children, ...args }) => (
    <Figure>
      <Image
        alt=""
        aspectRatio="16:5"
        sizes="(max-width: 37.5rem) 640px, (max-width: 72.5rem) 1280px, 1440px"
        src="https://picsum.photos/1440/450"
        srcSet="https://picsum.photos/640/200 640w, https://picsum.photos/1280/400 1280w, https://picsum.photos/1440/450 1440w"
      />
      <Figure.Caption {...args}>{children}</Figure.Caption>
    </Figure>
  ),
  tags: ['!manifest'],
} satisfies Meta<typeof Figure.Caption>

export default meta

type Story = StoryObj<typeof meta>

export const Caption: Story = {
  args: {
    children: exampleCaption(),
  },
}

export const InverseColour: Story = {
  args: {
    children: exampleCaption(),
    color: 'inverse',
  },
  decorators: [maximiseInlineSize('vi-medium')],
}
