/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Card, Metadata } from '@amsterdam/design-system-react/src'

import { default as cardMeta } from './Card.stories'

const meta = {
  ...cardMeta,
  title: 'Components/Navigation/Card',
} satisfies Meta<typeof Card>

export default meta

type Story = StoryObj<typeof meta>

const NewsCard = ({ fit }: { readonly fit?: 'contain' }) => (
  <Card>
    <Card.Image alt="" fit={fit} src="https://picsum.photos/id/122/800/1200" />
    <Card.Content>
      <Card.HeadingGroup>
        <Card.Heading level={3}>
          <Card.Link href="/">Nederlands eerste houten woonwijk komt in Zuidoost</Card.Link>
          <Card.Link className="hover" href="/">
            Nederlands eerste houten woonwijk komt in Zuidoost
          </Card.Link>
        </Card.Heading>
        <Metadata size="small">Nieuws</Metadata>
      </Card.HeadingGroup>
      <div>
        <p>We bouwen een levendige, groene en duurzame woonbuurt tussen de Gooiseweg en het Nelson Mandelapark.</p>
      </div>
    </Card.Content>
  </Card>
)

// Without a Card Link there is no ::after overlay and no suppressed focus ring, which is its own visual variant.
const StaticCard = () => (
  <Card>
    <Card.HeadingGroup>
      <Card.Heading level={3}>Toetsenbordweg</Card.Heading>
      <Metadata size="small">Noord</Metadata>
    </Card.HeadingGroup>
    <div>
      <p>
        Toetsenbordweg 41
        <br />
        1033 MZ Amsterdam
      </p>
    </div>
  </Card>
)

/*
 * Both sides of the 36rem container width at which a Card with an image and a Content switches to a
 * horizontal layout. Each Card sits in its own query container, so one snapshot covers both layouts.
 * The image is portrait, so contain and cover are visibly different: the horizontal Card contains
 * the whole image in its narrow column, while the other two use the default cover fit.
 * The StaticCard has no image, so it never switches layout and needs only one container width.
 */
export const Test: Story = {
  render: () => (
    <div className="_ams-tests-stack">
      <div className="ams-query-container-inline-size" style={{ inlineSize: '24rem' }}>
        <NewsCard />
      </div>
      <div className="ams-query-container-inline-size" style={{ inlineSize: '35.9375rem' }}>
        <NewsCard />
      </div>
      <div className="ams-query-container-inline-size" style={{ inlineSize: '48rem' }}>
        <NewsCard fit="contain" />
      </div>
      <div className="ams-query-container-inline-size" style={{ inlineSize: '24rem' }}>
        <StaticCard />
      </div>
    </div>
  ),
  tags: ['!dev', '!autodocs', '!manifest'],
}
