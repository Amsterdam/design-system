/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ComponentProps } from 'react'

import { Button, Column, Row, StandaloneLink } from '@amsterdam/design-system-react'
import { EditIcon } from '@amsterdam/design-system-react-icons'
import { DataList } from '@amsterdam/design-system-react/src'
import { Children } from 'react'

import { renderComponentVariants } from '#storybook/_common/renderComponentVariants'

import { default as dataListMeta } from './DataList.stories'

const meta = {
  ...dataListMeta,
  title: 'Components/Containers/Data List',
} satisfies Meta<typeof DataList>

export default meta

type Story = StoryObj<typeof meta>

type DataListProps = ComponentProps<typeof DataList>

/**
 * Repeat each variant in the default container, at 31.99rem (stacked), and at
 * 32rem (side by side).
 */
const DataListWithContainerQueryExamples = (props: DataListProps) => {
  return (
    <Column>
      <DataList {...props} />
      <DataList {...props}>{Children.toArray(props.children)[0]}</DataList>

      {/* Data List in a narrow container */}
      <div className="ams-query-container-inline-size" style={{ inlineSize: '31.99rem' }}>
        <DataList {...props} />
      </div>

      {/* Data List in the narrowest horizontal container */}
      <div className="ams-query-container-inline-size" style={{ inlineSize: '32rem' }}>
        <DataList {...props} />
      </div>
    </Column>
  )
}

export const Test: Story = {
  args: {
    children: [
      // Key and value only
      <DataList.Item key={1}>
        <DataList.Key>Naam</DataList.Key>
        <DataList.Value>Magere Brug</DataList.Value>
      </DataList.Item>,

      // Key, value and one action
      <DataList.Item key={2}>
        <DataList.Key>Bouwjaar</DataList.Key>
        <DataList.Value>1934</DataList.Value>
        <DataList.Actions>
          <StandaloneLink href="#" icon={EditIcon}>
            Wijzigen<span className="ams-visually-hidden"> bouwjaar</span>
          </StandaloneLink>
        </DataList.Actions>
      </DataList.Item>,

      // Two actions
      <DataList.Item key={3}>
        <DataList.Key>Foto</DataList.Key>
        <DataList.Value>Voorzijde</DataList.Value>
        <DataList.Actions>
          <Row wrap>
            <Button variant="tertiary">
              Wijzigen<span className="ams-visually-hidden"> foto</span>
            </Button>
            <Button variant="tertiary">
              Verwijderen<span className="ams-visually-hidden"> foto</span>
            </Button>
          </Row>
        </DataList.Actions>
      </DataList.Item>,
    ],
  },
  render: (args, context) => renderComponentVariants(DataListWithContainerQueryExamples, { args }, context),
  tags: ['!dev', '!autodocs', '!manifest'],
}
