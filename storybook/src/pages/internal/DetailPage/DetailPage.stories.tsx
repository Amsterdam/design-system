/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'
import type { FeatureCollection } from 'geojson'

import {
  ActionGroup,
  Breadcrumb,
  Button,
  DataList,
  Grid,
  Heading,
  LinkList,
  Paragraph,
  Row,
  Table,
  TableOfContents,
} from '@amsterdam/design-system-react'
import { LinkExternalIcon, PencilIcon, PlusIcon } from '@amsterdam/design-system-react-icons'

import { commonMeta, pageParameters } from '../common/commonMeta'
import { PageLayout } from '../common/PageLayout'
import detailPageData from './detailPageData.json'
import { DetailPageMenu } from './DetailPageMenu'
import { ObjectInformationMap } from './ObjectInformationMap'

// A JSON import widens the literal type names GeoJSON relies on to string.
const geoJson = detailPageData.geoJson as FeatureCollection

const meta = {
  ...commonMeta,
  title: 'Pages/Internal/Detail Page',
  decorators: [
    // This page has a Menu of its own, with the section its record belongs to in place of Projecten.
    (Story) => (
      <PageLayout menu={DetailPageMenu}>
        <Story />
      </PageLayout>
    ),
  ],
  parameters: pageParameters(
    'Shows the details of a single object, a case, or a person, with the actions a user can take on it.',
  ),
} satisfies Meta

export default meta

export const Default: StoryObj = {
  parameters: {
    docs: {
      source: {
        // Because this story’s `render` takes no argument, the Code Panel prints its source as written, the story
        // wrapper and its types included. Provide the source by hand so the panel shows the markup to compose,
        // without that scaffolding.
        code: `<Grid paddingVertical="x-large">
  {/* Internal pages give every Grid the same paddingVertical of x-large. */}
  <Grid.Cell appearance="transparent" span="all">
    <Breadcrumb>
      {detailPageData.breadcrumbs.map((breadcrumb) => (
        <Breadcrumb.Link href="#" key={breadcrumb}>
          {breadcrumb}
        </Breadcrumb.Link>
      ))}
    </Breadcrumb>
    <Row align="between" alignVertical="center" wrap>
      <Heading level={1}>{detailPageData.name}</Heading>
      <ActionGroup>
        <Button icon={PlusIcon} variant="secondary">
          Toevoegen aan export
        </Button>
        <Button icon={PencilIcon}>Bewerken</Button>
      </ActionGroup>
    </Row>
  </Grid.Cell>

  {/* Each column takes a Subgrid of its own, so a tall block in one does not push the other down. */}
  <Grid.Subgrid span={{ narrow: 4, medium: 3, wide: 4 }} start={{ narrow: 1, medium: 6, wide: 9 }}>
    <Grid.Cell span="all">
      <TableOfContents heading="Op deze pagina">
        <TableOfContents.List>
          <TableOfContents.Link href="#algemene-informatie" label="Algemene informatie" />
          <TableOfContents.Link href="#geschiedenis" label="Geschiedenis" />
          <TableOfContents.Link href="#locatie" label="Locatie" />
        </TableOfContents.List>
      </TableOfContents>
    </Grid.Cell>
    <Grid.Cell span="all">
      {/*
       * A level 2 heading, so it does not nest under the heading of the Table of Contents, which is a level 2 too.
       * Both take the size of a level 3.
       */}
      <Heading className="ams-mb-s" level={2} size="level-3">Bronnen</Heading>
      <LinkList>
        {detailPageData.links.map(({ label, url }) => (
          <LinkList.Link href={url} icon={LinkExternalIcon} key={url}>
            {label}
          </LinkList.Link>
        ))}
      </LinkList>
    </Grid.Cell>
  </Grid.Subgrid>

  {/*
   * The side column comes first in the source, so on narrow screens it sits above the content.
   * rowStart moves this column up into the same row as the side column on wider screens.
   */}
  <Grid.Subgrid rowStart={{ narrow: 3, medium: 2, wide: 2 }} span={{ narrow: 4, medium: 5, wide: 8 }}>
    <Grid.Cell className="ams-prose" span="all">
      {/* ams-prose sets the vertical rhythm between the heading, the paragraph and the Data List. */}
      <Heading id="algemene-informatie" level={2}>Algemene informatie</Heading>
      <Paragraph>{detailPageData.description}</Paragraph>
      <DataList>
        {detailPageData.basicInformation.map(({ description, term }) => (
          <DataList.Item key={term}>
            <DataList.Key>{term}</DataList.Key>
            <DataList.Value>{description}</DataList.Value>
          </DataList.Item>
        ))}
      </DataList>
    </Grid.Cell>
    <Grid.Cell className="ams-prose" span="all">
      <Heading id="geschiedenis" level={2}>Geschiedenis</Heading>
      <Table>
        {/* Table.Caption gives the table its accessible name. */}
        <Table.Caption>
          <Heading level={3}>Historische mijlpalen</Heading>
        </Table.Caption>
        <Table.Header>
          <Table.Row>
            <Table.HeaderCell align="end" scope="col">
              Jaar
            </Table.HeaderCell>
            <Table.HeaderCell scope="col">Gebeurtenis</Table.HeaderCell>
            <Table.HeaderCell scope="col">Toelichting</Table.HeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {detailPageData.history.map(({ details, event, year }) => (
            <Table.Row key={year}>
              <Table.HeaderCell align="end" scope="row">
                {year}
              </Table.HeaderCell>
              <Table.Cell>{event}</Table.Cell>
              <Table.Cell>{details}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Grid.Cell>
    <Grid.Cell span="all">
      {/* Prose has no rule for a map, so every element but the last in this cell sets its own margin. */}
      <Heading className="ams-mb-s" id="locatie" level={2}>Locatie</Heading>
      {/*
       * The map comes from Leaflet, a mapping library outside the design system, with two zoom Buttons on top.
       * Its region takes its accessible name from the heading above, through aria-labelledby="locatie".
       */}
      <ObjectInformationMap geoJson={geoJson} />
    </Grid.Cell>
  </Grid.Subgrid>
</Grid>`,
        language: 'tsx',
      },
    },
  },
  render: () => (
    <Grid paddingVertical="x-large">
      {/* Internal pages give every Grid the same paddingVertical of x-large. */}
      <Grid.Cell appearance="transparent" span="all">
        <Breadcrumb>
          {detailPageData.breadcrumbs.map((breadcrumb) => (
            <Breadcrumb.Link href="#" key={breadcrumb}>
              {breadcrumb}
            </Breadcrumb.Link>
          ))}
        </Breadcrumb>
        <Row align="between" alignVertical="center" wrap>
          <Heading level={1}>{detailPageData.name}</Heading>
          <ActionGroup>
            <Button icon={PlusIcon} variant="secondary">
              Toevoegen aan export
            </Button>
            <Button icon={PencilIcon}>Bewerken</Button>
          </ActionGroup>
        </Row>
      </Grid.Cell>

      {/* Each column takes a Subgrid of its own, so a tall block in one does not push the other down. */}
      <Grid.Subgrid span={{ narrow: 4, medium: 3, wide: 4 }} start={{ narrow: 1, medium: 6, wide: 9 }}>
        <Grid.Cell span="all">
          <TableOfContents heading="Op deze pagina">
            <TableOfContents.List>
              <TableOfContents.Link href="#algemene-informatie" label="Algemene informatie" />
              <TableOfContents.Link href="#geschiedenis" label="Geschiedenis" />
              <TableOfContents.Link href="#locatie" label="Locatie" />
            </TableOfContents.List>
          </TableOfContents>
        </Grid.Cell>
        <Grid.Cell span="all">
          {/*
           * A level 2 heading, so it does not nest under the heading of the Table of Contents, which is a level 2 too.
           * Both take the size of a level 3.
           */}
          <Heading className="ams-mb-s" level={2} size="level-3">
            Bronnen
          </Heading>
          <LinkList>
            {detailPageData.links.map(({ label, url }) => (
              <LinkList.Link href={url} icon={LinkExternalIcon} key={url}>
                {label}
              </LinkList.Link>
            ))}
          </LinkList>
        </Grid.Cell>
      </Grid.Subgrid>

      {/*
       * The side column comes first in the source, so on narrow screens it sits above the content.
       * rowStart moves this column up into the same row as the side column on wider screens.
       */}
      <Grid.Subgrid rowStart={{ narrow: 3, medium: 2, wide: 2 }} span={{ narrow: 4, medium: 5, wide: 8 }}>
        <Grid.Cell className="ams-prose" span="all">
          {/* ams-prose sets the vertical rhythm between the heading, the paragraph and the Data List. */}
          <Heading id="algemene-informatie" level={2}>
            Algemene informatie
          </Heading>
          <Paragraph>{detailPageData.description}</Paragraph>
          <DataList>
            {detailPageData.basicInformation.map(({ description, term }) => (
              <DataList.Item key={term}>
                <DataList.Key>{term}</DataList.Key>
                <DataList.Value>{description}</DataList.Value>
              </DataList.Item>
            ))}
          </DataList>
        </Grid.Cell>
        <Grid.Cell className="ams-prose" span="all">
          <Heading id="geschiedenis" level={2}>
            Geschiedenis
          </Heading>
          <Table>
            {/* Table.Caption gives the table its accessible name. */}
            <Table.Caption>
              <Heading level={3}>Historische mijlpalen</Heading>
            </Table.Caption>
            <Table.Header>
              <Table.Row>
                <Table.HeaderCell align="end" scope="col">
                  Jaar
                </Table.HeaderCell>
                <Table.HeaderCell scope="col">Gebeurtenis</Table.HeaderCell>
                <Table.HeaderCell scope="col">Toelichting</Table.HeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {detailPageData.history.map(({ details, event, year }) => (
                <Table.Row key={year}>
                  <Table.HeaderCell align="end" scope="row">
                    {year}
                  </Table.HeaderCell>
                  <Table.Cell>{event}</Table.Cell>
                  <Table.Cell>{details}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table>
        </Grid.Cell>
        <Grid.Cell span="all">
          {/* Prose has no rule for a map, so every element but the last in this cell sets its own margin. */}
          <Heading className="ams-mb-s" id="locatie" level={2}>
            Locatie
          </Heading>
          {/*
           * The map comes from Leaflet, a mapping library outside the design system, with two zoom Buttons on top.
           * Its region takes its accessible name from the heading above, through aria-labelledby="locatie".
           */}
          <ObjectInformationMap geoJson={geoJson} />
        </Grid.Cell>
      </Grid.Subgrid>
    </Grid>
  ),
}
