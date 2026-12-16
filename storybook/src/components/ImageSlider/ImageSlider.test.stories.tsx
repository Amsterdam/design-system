/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { ImageSlider } from '@amsterdam/design-system-react/src'
import { expect, waitFor, within } from 'storybook/test'

import { renderComponentVariants } from '#storybook/_common/renderComponentVariants'

import { default as imageSliderMeta } from './ImageSlider.stories'

const meta = {
  ...imageSliderMeta,
  title: 'Components/Media/Image Slider',
} satisfies Meta<typeof ImageSlider>

export default meta

type Story = StoryObj<typeof meta>

async function expectOnlySlideVisible(slides: Element[], visibleIdx: number) {
  await waitFor(() => {
    slides.forEach((slide, idx) => {
      if (idx === visibleIdx) {
        expect(slide).not.toHaveAttribute('aria-hidden')
      } else {
        expect(slide).toHaveAttribute('aria-hidden', 'true')
      }
    })
  })
}

export const Test: Story = {
  args: {
    images: [
      {
        alt: 'Bridge',
        src: 'https://picsum.photos/id/122/1280/720',
      },
      {
        alt: 'Bunker',
        src: 'https://picsum.photos/id/101/1280/720',
      },
      {
        alt: 'Chairs',
        src: 'https://picsum.photos/id/153/1280/720',
      },
      {
        alt: 'Droplet',
        src: 'https://picsum.photos/id/159/1280/720',
      },
      {
        alt: 'Dew',
        src: 'https://picsum.photos/id/123/1280/720',
      },
    ],
  },
  play: async ({ args, canvas, userEvent }) => {
    const slides = within(canvas.getByTestId('interaction-test')).getAllByRole('tabpanel', { hidden: true })
    await expect(slides).toHaveLength(args.images.length)
    const [previousButton, nextButton] = canvas.queryAllByRole('button')

    if (!nextButton || !previousButton) {
      return
    }

    // Click on next button to end of slides and test if aria-hidden is set correctly
    for (let i = 0; i < slides.length; i++) {
      if (i > 0) {
        await userEvent.click(nextButton)
      }
      await expectOnlySlideVisible(slides, i)
    }

    // Click on previous button back to start of slides and test if aria-hidden is set correctly
    for (let i = slides.length - 1; i > 0; i--) {
      await userEvent.click(previousButton)
      await expectOnlySlideVisible(slides, i - 1)
    }

    // Click on third thumbnail button and show that slide
    const thirdThumbnailButton = canvas.getAllByRole('tab', { name: 'Afbeelding: Chairs' })[0]
    await userEvent.click(thirdThumbnailButton)
    await expectOnlySlideVisible(slides, 2)
  },
  render: (args, context) => (
    <>
      <ImageSlider {...args} data-testid="interaction-test" />
      {renderComponentVariants(ImageSlider, { args }, context)}
    </>
  ),
  tags: ['!dev', '!autodocs', '!manifest'],
}
