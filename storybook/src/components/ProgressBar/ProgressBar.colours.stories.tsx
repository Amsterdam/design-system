/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Column, Grid, Spotlight } from '@amsterdam/design-system-react'
import { ProgressBar } from '@amsterdam/design-system-react/src'

const meta = {
  title: 'Components/Feedback/Progress Bar',
  component: ProgressBar,
  args: {
    max: 10,
    text: '4 van de 10 stappen',
    value: 4,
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
      <ProgressBar {...args} />
      {contrastBackgrounds.map((background) => (
        <Spotlight color={background} key={background}>
          <Grid paddingVertical="large">
            <Grid.Cell span="all">
              <ProgressBar {...args} color="contrast" text={`Contrast op ${background}: ${args.text}`} />
            </Grid.Cell>
          </Grid>
        </Spotlight>
      ))}
      {inverseBackgrounds.map((background) => (
        <Spotlight color={background} key={background ?? 'default'}>
          <Grid paddingVertical="large">
            <Grid.Cell span="all">
              <ProgressBar {...args} color="inverse" text={`Inverse op ${background ?? 'purple'}: ${args.text}`} />
            </Grid.Cell>
          </Grid>
        </Spotlight>
      ))}
    </Column>
  ),
}
