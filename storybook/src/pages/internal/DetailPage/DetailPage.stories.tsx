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
import detailPageData from './detailPageData.json'
import { ObjectInformationMap } from './ObjectInformationMap'

// A JSON import widens the literal type names GeoJSON relies on to string.
const geoJson = detailPageData.geoJson as FeatureCollection

const meta = {
  ...commonMeta,
  title: 'Pages/Internal/Detail Page',
  parameters: pageParameters(
    'Shows everything known about a single record, such as a place, a permit or a case: ' +
      'its details, its history and where it is, with the actions a user can take on it.',
  ),
} satisfies Meta

export default meta

export const Default: StoryObj = {
  parameters: {
    docs: {
      source: {
        // Because the `render` of this story lives on the shared meta, its own source is nothing but these parameters,
        // and that is all the Code Panel would print. Provide the source by hand so the layout reads the way a
        // developer would write it, without the interactive state.
        code: `<Grid paddingVertical="x-large">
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

  <Grid.Subgrid span={{ narrow: 4, medium: 3, wide: 4 }} start={{ narrow: 1, medium: 6, wide: 9 }}>
    <Grid.Cell span="all">
      <TableOfContents heading="Op deze pagina">
        <TableOfContents.List>
          <TableOfContents.Link href="#algemene-informatie" label="Algemene informatie" />
          <TableOfContents.Link href="#geschiedenis" label="Geschiedenis" />
          <TableOfContents.Link href="#kaart" label="Kaart" />
        </TableOfContents.List>
      </TableOfContents>
    </Grid.Cell>
    <Grid.Cell span="all">
      <Heading className="ams-mb-xs" level={3}>Bronnen</Heading>
      <LinkList>
        {detailPageData.links.map(({ label, url }) => (
          <LinkList.Link href={url} icon={LinkExternalIcon} key={url}>
            {label}
          </LinkList.Link>
        ))}
      </LinkList>
    </Grid.Cell>
  </Grid.Subgrid>

  <Grid.Subgrid rowStart={{ narrow: 3, medium: 2, wide: 2 }} span={{ narrow: 4, medium: 5, wide: 8 }}>
    <Grid.Cell className="ams-prose" span="all">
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
        <Table.Caption>
          <Heading level={3}>Historische mijlpalen</Heading>
        </Table.Caption>
        <Table.Header>
          <Table.Row>
            <Table.HeaderCell scope="col">Jaar</Table.HeaderCell>
            <Table.HeaderCell scope="col">Gebeurtenis</Table.HeaderCell>
            <Table.HeaderCell scope="col">Toelichting</Table.HeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {detailPageData.history.map(({ details, event, year }) => (
            <Table.Row key={year}>
              <Table.HeaderCell scope="row">{year}</Table.HeaderCell>
              <Table.Cell>{event}</Table.Cell>
              <Table.Cell>{details}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Grid.Cell>
    <Grid.Cell span="all">
      <Heading className="ams-mb-s" id="kaart" level={2}>Kaart</Heading>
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

      <Grid.Subgrid span={{ narrow: 4, medium: 3, wide: 4 }} start={{ narrow: 1, medium: 6, wide: 9 }}>
        <Grid.Cell span="all">
          <TableOfContents heading="Op deze pagina">
            <TableOfContents.List>
              <TableOfContents.Link href="#algemene-informatie" label="Algemene informatie" />
              <TableOfContents.Link href="#geschiedenis" label="Geschiedenis" />
              <TableOfContents.Link href="#kaart" label="Kaart" />
            </TableOfContents.List>
          </TableOfContents>
        </Grid.Cell>
        <Grid.Cell span="all">
          <Heading className="ams-mb-xs" level={3}>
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

      <Grid.Subgrid rowStart={{ narrow: 3, medium: 2, wide: 2 }} span={{ narrow: 4, medium: 5, wide: 8 }}>
        <Grid.Cell className="ams-prose" span="all">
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
            <Table.Caption>
              <Heading level={3}>Historische mijlpalen</Heading>
            </Table.Caption>
            <Table.Header>
              <Table.Row>
                <Table.HeaderCell scope="col">Jaar</Table.HeaderCell>
                <Table.HeaderCell scope="col">Gebeurtenis</Table.HeaderCell>
                <Table.HeaderCell scope="col">Toelichting</Table.HeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {detailPageData.history.map(({ details, event, year }) => (
                <Table.Row key={year}>
                  <Table.HeaderCell scope="row">{year}</Table.HeaderCell>
                  <Table.Cell>{event}</Table.Cell>
                  <Table.Cell>{details}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table>
        </Grid.Cell>
        <Grid.Cell span="all">
          <Heading className="ams-mb-s" id="kaart" level={2}>
            Kaart
          </Heading>
          <ObjectInformationMap geoJson={geoJson} />
        </Grid.Cell>
      </Grid.Subgrid>
    </Grid>
  ),
}
