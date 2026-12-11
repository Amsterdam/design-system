/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { CardImageProps } from '@amsterdam/design-system-react/src'
import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ComponentProps } from 'react'

import { Column, Grid, Paragraph } from '@amsterdam/design-system-react'
import { Card, Metadata } from '@amsterdam/design-system-react/src'
import { aspectRatioOptions } from '@amsterdam/design-system-react/src/common/types'

import { maximiseInlineSize, wrapInInlineSizeQueryContainer } from '#storybook/_common/decorators'
import { formatDate } from '#storybook/_common/formatDate'

const meta = {
  title: 'Components/Navigation/Card',
  component: Card,
  subcomponents: {
    'Card.Heading': Card.Heading,
    'Card.HeadingGroup': Card.HeadingGroup,
    'Card.Image': Card.Image,
    'Card.Link': Card.Link,
  },
} satisfies Meta<typeof Card>

export default meta

type Story = StoryObj<typeof meta>

type DefaultProps = {
  category: string
  date: string
  heading: string
  imageSrc: string
  text: string
} & Pick<CardImageProps, 'aspectRatio' | 'fit'> &
  Readonly<ComponentProps<typeof Card>>

type DefaultStory = StoryObj<DefaultProps>

/**
 * The image is portrait while the shape of the image is 16 by 9, so `fit` has something to do here.
 * An image that already matches the shape it is given looks the same either way.
 */
export const Default: DefaultStory = {
  args: {
    aspectRatio: '16:9',
    category: 'Nieuws',
    date: formatDate(Date.now()),
    heading: 'Nederlands eerste houten woonwijk komt in Zuidoost',
    imageSrc: 'https://picsum.photos/800/1200',
    text: 'We bouwen een levendige, groene en duurzame woonbuurt tussen de Gooiseweg en het Nelson Mandelapark.',
  },
  // These argTypes describe flattened args specific to this composed story; the meta cannot provide them.
  argTypes: {
    aspectRatio: {
      control: { type: 'select' },
      options: aspectRatioOptions,
    },
    category: { control: 'text' },
    date: { control: 'text' },
    fit: {
      control: {
        labels: { undefined: 'default (cover)' },
        type: 'radio',
      },
      options: [undefined, 'contain'],
    },
    heading: { control: 'text' },
    imageSrc: { control: 'text' },
    text: { control: 'text' },
  },
  // The query container keeps this Card below the width at which it would switch to a horizontal layout.
  decorators: [wrapInInlineSizeQueryContainer(), maximiseInlineSize('24rem')],
  render: ({ aspectRatio, category, date, fit, heading, imageSrc, text, ...args }) => (
    <Card {...args}>
      <Card.Image alt="" aspectRatio={aspectRatio} fit={fit} src={imageSrc} />
      <Card.Content>
        <Card.HeadingGroup>
          <Card.Heading level={3}>
            <Card.Link href="/">{heading}</Card.Link>
          </Card.Heading>
          {/* The Metadata is written after the heading and displayed above it, so the heading is read first. */}
          <Metadata size="small">{category}</Metadata>
        </Card.HeadingGroup>
        <Column gap="small">
          <Paragraph>{text}</Paragraph>
          <Metadata size="small">{date}</Metadata>
        </Column>
      </Card.Content>
    </Card>
  ),
}

export const WithMetadata: Story = {
  args: {
    children: [
      <Card.HeadingGroup key={1}>
        <Card.Heading level={2}>
          <Card.Link href="/">Monitor Attracties MRA</Card.Link>
        </Card.Heading>
        <Metadata size="small">Dossier</Metadata>
      </Card.HeadingGroup>,
      <Paragraph key={2}>
        Ontwikkeling van het aantal attracties en bezoekers in de metropoolregio Amsterdam.
      </Paragraph>,
    ],
  },
  decorators: [maximiseInlineSize('24rem')],
}

/**
 * A Card that pairs an image with a Card Content switches to a horizontal layout once its container is wider
 * than 36rem. Resize the container to see it change; the markup is the same in both layouts.
 */
export const HorizontalLayout: DefaultStory = {
  args: Default.args,
  argTypes: Default.argTypes,
  decorators: [wrapInInlineSizeQueryContainer(undefined, { inlineSize: '56rem', maxInlineSize: '100%' })],
  render: Default.render,
}

/**
 * Both Cards show the same portrait photograph in the same area, which is 16 by 9 as usual.
 * The first keeps all of the image in view; the second uses the default fit and crops to fill the area.
 */
export const ImageFit: Story = {
  parameters: {
    layout: 'fullscreen',
  },
  // Storybook needs a render function with an args parameter to correctly render Code view, even if we don't use it in this story.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  render: (args) => (
    <Grid paddingVertical="x-large">
      <Grid.Cell span={{ narrow: 4, medium: 4, wide: 6 }}>
        <Card>
          <Card.Image alt="" fit="contain" src="https://picsum.photos/id/122/800/1200" />
          <Card.Heading level={2}>
            <Card.Link href="#">Volledig in beeld</Card.Link>
          </Card.Heading>
          <Paragraph>De afbeelding past in het vlak, met de achtergrond ernaast.</Paragraph>
        </Card>
      </Grid.Cell>
      <Grid.Cell span={{ narrow: 4, medium: 4, wide: 6 }}>
        <Card>
          <Card.Image alt="" src="https://picsum.photos/id/122/800/1200" />
          <Card.Heading level={2}>
            <Card.Link href="#">Bijgesneden</Card.Link>
          </Card.Heading>
          <Paragraph>De afbeelding vult het vlak, waarbij de boven- en onderkant wegvallen.</Paragraph>
        </Card>
      </Grid.Cell>
    </Grid>
  ),
}

export const TopTasks: Story = {
  parameters: {
    layout: 'fullscreen',
  },
  render: (args) => (
    <Grid paddingVertical="x-large">
      <Grid.Cell span={{ narrow: 4, medium: 4, wide: 3 }}>
        <Card {...args}>
          <Card.Heading level={2}>
            <Card.Link href="#">Gemeentebelastingen</Card.Link>
          </Card.Heading>
          <Paragraph>
            Bekijk welke belastingen en heffingen er zijn, hoe u bezwaar maakt of een betalingsregeling treft.
          </Paragraph>
        </Card>
      </Grid.Cell>
      <Grid.Cell span={{ narrow: 4, medium: 4, wide: 3 }}>
        <Card>
          <Card.Heading level={2}>
            <Card.Link href="#">Parkeren + Reizen (P+R)</Card.Link>
          </Card.Heading>
          <Paragraph>U kunt met uw auto goedkoop parkeren bij een P+R-locatie aan de rand van de stad.</Paragraph>
        </Card>
      </Grid.Cell>
      <Grid.Cell span={{ narrow: 4, medium: 4, wide: 3 }}>
        <Card>
          <Card.Heading level={2}>
            <Card.Link href="#">Paspoort, ID-kaart en rijbewijs</Card.Link>
          </Card.Heading>
          <Paragraph>Vraag deze bewijzen aan of verleng ze. Geef een vermissing aan.</Paragraph>
        </Card>
      </Grid.Cell>
      <Grid.Cell span={{ narrow: 4, medium: 4, wide: 3 }}>
        <Card>
          <Card.Heading level={2}>
            <Card.Link href="#">Onderwijs</Card.Link>
          </Card.Heading>
          <Paragraph>
            Meld een kind aan voor basisschool, middelbare school of kinderopvang. Bekijk het kindtegoed op uw Stadspas.
          </Paragraph>
        </Card>
      </Grid.Cell>
    </Grid>
  ),
}

export const WithoutLink: Story = {
  parameters: {
    layout: 'fullscreen',
  },
  render: (args) => (
    <Grid as="ul" paddingVertical="x-large">
      <Grid.Cell as="li" span={{ narrow: 4, medium: 4, wide: 4 }}>
        <Card {...args}>
          <Card.HeadingGroup>
            <Card.Heading level={2}>Toetsenbordweg</Card.Heading>
            <Metadata size="small">Noord</Metadata>
          </Card.HeadingGroup>
          <Paragraph>
            Toetsenbordweg 41
            <br />
            1033 MZ Amsterdam
            <br />
            Maandag – zaterdag: 08.00 – 17.00 uur
            <br />
            Zondag: 10.00 – 16.00 uur
          </Paragraph>
        </Card>
      </Grid.Cell>
      <Grid.Cell as="li" span={{ narrow: 4, medium: 4, wide: 4 }}>
        <Card>
          <Card.HeadingGroup>
            <Card.Heading level={2}>Nijverheidslaan</Card.Heading>
            <Metadata size="small">Weesp</Metadata>
          </Card.HeadingGroup>
          <Paragraph>
            Nijverheidslaan 1
            <br />
            1382 LE Weesp
            <br />
            Maandag – zaterdag: 08.00 – 17.00 uur
          </Paragraph>
        </Card>
      </Grid.Cell>
      <Grid.Cell as="li" span={{ narrow: 4, medium: 4, wide: 4 }}>
        <Card>
          <Card.HeadingGroup>
            <Card.Heading level={2}>Meerkerkdreef</Card.Heading>
            <Metadata size="small">Zuidoost</Metadata>
          </Card.HeadingGroup>
          <Paragraph>
            Meerkerkdreef 31
            <br />
            1106 GZ Amsterdam
            <br />
            Maandag – zaterdag: 08.00 – 17.00 uur
            <br />
            Zondag: 10.00 – 16.00 uur
          </Paragraph>
        </Card>
      </Grid.Cell>
    </Grid>
  ),
}
