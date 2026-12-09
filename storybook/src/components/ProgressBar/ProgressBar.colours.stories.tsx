/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Column, Grid, Paragraph, Spotlight } from '@amsterdam/design-system-react'
import { ProgressBar } from '@amsterdam/design-system-react/src'

const meta = {
  title: 'Components/Feedback/Progress Bar',
  component: ProgressBar,
  args: {
    max: 30,
    value: 12,
  },
  tags: ['!autodocs', '!manifest'],
} satisfies Meta<typeof ProgressBar>

export default meta

type Story = StoryObj<typeof meta>

const contrastBackgrounds = ['lime', 'orange', 'yellow'] as const
const inverseBackgrounds = [undefined, 'azure', 'green', 'magenta'] as const

export const TemporaryColours: Story = {
  argTypes: {
    color: { control: false },
  },
  render: (args) => (
    <Column>
      <Column gap="x-small">
        <Paragraph id="colours-default">12 van de 30 meldingen afgehandeld</Paragraph>
        <ProgressBar {...args} aria-labelledby="colours-default" />
      </Column>
      {contrastBackgrounds.map((background) => (
        <Spotlight color={background} key={background}>
          <Grid paddingVertical="large">
            <Grid.Cell span="all">
              <Column gap="x-small">
                <Paragraph id={`colours-${background}`}>Contrast op {background}</Paragraph>
                <ProgressBar {...args} aria-labelledby={`colours-${background}`} color="contrast" />
              </Column>
            </Grid.Cell>
          </Grid>
        </Spotlight>
      ))}
      {inverseBackgrounds.map((background) => (
        <Spotlight color={background} key={background ?? 'purple'}>
          <Grid paddingVertical="large">
            <Grid.Cell span="all">
              <Column gap="x-small">
                <Paragraph color="inverse" id={`colours-${background ?? 'purple'}`}>
                  Inverse op {background ?? 'purple'}
                </Paragraph>
                <ProgressBar {...args} aria-labelledby={`colours-${background ?? 'purple'}`} color="inverse" />
              </Column>
            </Grid.Cell>
          </Grid>
        </Spotlight>
      ))}
    </Column>
  ),
}
