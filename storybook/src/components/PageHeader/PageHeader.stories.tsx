/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'
import type { CSSProperties, ReactNode } from 'react'

import { Columns, Grid, Heading, LinkList } from '@amsterdam/design-system-react'
import { LogInIcon, PlusIcon, SearchIcon } from '@amsterdam/design-system-react-icons'
import { PageHeader } from '@amsterdam/design-system-react/src'
import { logoBrands } from '@amsterdam/design-system-react/src/Logo/Logo'
import { useState } from 'react'

import { linkComponentArgType } from '#storybook/_common/argTypes'
import { wrapInPage } from '#storybook/_common/decorators'
import { topics } from '#storybook/_common/exampleContent'
import { iconArgType } from '#storybook/_common/iconArgTypes'

import ExampleLogo from '../Logo/ExampleLogo'
import { collapsibleMenuItems, headerMenuItems } from './content'

const meta = {
  title: 'Components/Containers/Page Header',
  component: PageHeader,
  argTypes: {
    // The render below controls the mega menu, so live `open`/`defaultOpen` controls can't behave like the
    // real uncontrolled props. Disable them; a story can still set either through its `args`.
    defaultOpen: { control: false },
    logoBrand: {
      control: {
        labels: { undefined: 'amsterdam (default)' },
        type: 'select',
      },
      options: [undefined, ...logoBrands.filter((brand) => brand !== 'amsterdam')],
    },
    logoLinkComponent: linkComponentArgType,
    menuButtonIcon: {
      ...iconArgType(),
      control: {
        labels: { undefined: 'default icon' },
        type: 'select',
      },
    },
    menuItems: { control: false },
    onOpenChange: { action: 'openChange' },
    open: { control: false },
  },
  decorators: [wrapInPage],
  parameters: {
    layout: 'fullscreen',
  },
  // Control the mega menu so these example links can close it on click, the way an app would on navigation.
  // Seed from `defaultOpen` and defer to a provided `open` arg so a story can still set them through args.
  render: (args) => {
    const [open, setOpen] = useState(args.defaultOpen ?? false)

    return (
      <PageHeader
        {...args}
        onClick={(event) => {
          // The links are placeholders; keep any Page Header link (logo, inline menu, mega menu) from
          // navigating, and close the mega menu the way an app would on navigation.
          if (event.target instanceof Element && event.target.closest('a')) {
            event.preventDefault()
            setOpen(false)
          }
        }}
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen)
          args.onOpenChange?.(nextOpen)
        }}
        open={args.open ?? open}
      />
    )
  },
  subcomponents: {
    'PageHeader.MenuButton': PageHeader.MenuButton,
    'PageHeader.MenuLink': PageHeader.MenuLink,
  },
} satisfies Meta<typeof PageHeader>

export default meta

export type PageHeaderStory = StoryObj<typeof meta>

const CollapsibleMenuWithOneLink: ReactNode = (
  <Grid>
    <Grid.Cell span="all">
      <LinkList>
        <LinkList.Link href="#" lang="en">
          English
        </LinkList.Link>
      </LinkList>
    </Grid.Cell>
  </Grid>
)

export const Default: PageHeaderStory = {
  args: {
    children: (
      <Grid>
        <PageHeader.GridCellNarrowWindowOnly span="all">
          <LinkList>
            <LinkList.Link href="#" lang="en">
              English
            </LinkList.Link>
          </LinkList>
        </PageHeader.GridCellNarrowWindowOnly>
        <Grid.Cell span="all">
          <Heading className="ams-mb-s" level={2} size="level-3">
            Alle onderwerpen
          </Heading>
          {/* Columns spreads the topics over the width of the menu, while they stay one list. */}
          <Columns count={{ narrow: 1, medium: 2, wide: 3 }}>
            <LinkList>
              {topics.map((topic) => (
                <LinkList.Link href="#" key={topic}>
                  {topic}
                </LinkList.Link>
              ))}
            </LinkList>
          </Columns>
        </Grid.Cell>
      </Grid>
    ),
    menuItems: [
      <PageHeader.MenuLink href="#" key={1} lang="en">
        English
      </PageHeader.MenuLink>,
      <PageHeader.MenuLink fixed href="#" icon={SearchIcon} key={2}>
        Zoeken
      </PageHeader.MenuLink>,
    ],
  },
}

export const WithGroupsOfLinks: PageHeaderStory = {
  args: {
    brandName: 'Data Amsterdam',
    children: (
      <Grid>
        <PageHeader.GridCellNarrowWindowOnly span="all">
          <LinkList>
            <LinkList.Link href="#" lang="en">
              English
            </LinkList.Link>
          </LinkList>
        </PageHeader.GridCellNarrowWindowOnly>
        {/* ams-prose sets the vertical rhythm between the heading and the links of each section. */}
        <Grid.Cell className="ams-prose" span={4}>
          <Heading level={2} size="level-3">
            Onderdelen
          </Heading>
          <LinkList>
            {collapsibleMenuItems[0].map(({ href, label }) => (
              <LinkList.Link href={href} key={label}>
                {label}
              </LinkList.Link>
            ))}
          </LinkList>
        </Grid.Cell>
        <Grid.Cell className="ams-prose" span={4}>
          <Heading level={2} size="level-3">
            Over ons
          </Heading>
          <LinkList>
            {collapsibleMenuItems[1].map(({ href, label }) => (
              <LinkList.Link href={href} key={label}>
                {label}
              </LinkList.Link>
            ))}
          </LinkList>
        </Grid.Cell>
        <Grid.Cell className="ams-prose" span={4}>
          <Heading level={2} size="level-3">
            Help
          </Heading>
          <LinkList>
            {collapsibleMenuItems[2].map(({ href, label }) => (
              <LinkList.Link href={href} key={label}>
                {label}
              </LinkList.Link>
            ))}
          </LinkList>
        </Grid.Cell>
      </Grid>
    ),
    menuItems: [
      <PageHeader.MenuLink href="#" key={1} lang="en">
        English
      </PageHeader.MenuLink>,
      <PageHeader.MenuLink fixed href="#" icon={SearchIcon} key={2}>
        Zoeken
      </PageHeader.MenuLink>,
    ],
  },
}

export const WithMovingLinks: PageHeaderStory = {
  args: {
    children: (
      <Grid>
        <PageHeader.GridCellNarrowWindowOnly span="all">
          <LinkList>
            <LinkList.Link href="#" lang="en">
              English
            </LinkList.Link>
          </LinkList>
        </PageHeader.GridCellNarrowWindowOnly>
        <Grid.Cell span="all">
          <LinkList>
            <LinkList.Link href="#">Regular collapsible menu link</LinkList.Link>
          </LinkList>
        </Grid.Cell>
      </Grid>
    ),
    menuItems: [
      <PageHeader.MenuLink href="#" key={1} lang="en">
        English
      </PageHeader.MenuLink>,
      <PageHeader.MenuLink fixed href="#" icon={SearchIcon} key={2}>
        Zoeken
      </PageHeader.MenuLink>,
    ],
  },
}

export const WithoutMenuButtonOnWideWindow: PageHeaderStory = {
  args: {
    brandName: 'Aan de Amsterdamse grachten',
    children: (
      <Grid>
        <Grid.Cell span="all">
          <LinkList>
            {headerMenuItems.map(({ href, label }) => (
              <LinkList.Link href={href} key={label}>
                {label}
              </LinkList.Link>
            ))}
          </LinkList>
        </Grid.Cell>
      </Grid>
    ),
    menuItems: [
      ...headerMenuItems.map(({ href, label }) => (
        <PageHeader.MenuLink href={href} key={label}>
          {label}
        </PageHeader.MenuLink>
      )),
      <PageHeader.MenuLink fixed href="#" icon={SearchIcon} key="Zoeken">
        Zoeken
      </PageHeader.MenuLink>,
    ],
    noMenuButtonOnWideWindow: true,
  },
}

export const WithoutMenuButton: PageHeaderStory = {
  args: {
    brandName: 'Mijn Amsterdam',
    menuItems: (
      <PageHeader.MenuLink fixed href="#" icon={LogInIcon}>
        Inloggen
      </PageHeader.MenuLink>
    ),
  },
}

export const WithShortBrandName: PageHeaderStory = {
  args: {
    brandName: 'Amsterdam Design System',
    brandNameShort: 'ADS',
    menuItems: (
      <PageHeader.MenuLink fixed href="#" icon={LogInIcon}>
        Inloggen
      </PageHeader.MenuLink>
    ),
  },
}

export const WithCustomLogoLink: PageHeaderStory = {
  args: {
    logoAccessibleName: 'Gemeentelijke Gezondheidsdienst Amsterdam logo',
    logoBrand: 'ggd-amsterdam',
    logoLink: 'https://www.ggd.amsterdam.nl/',
    logoLinkTitle: 'Naar de voorpagina van de GGD Amsterdam',
  },
}

export const WithCustomTexts: PageHeaderStory = {
  args: {
    children: CollapsibleMenuWithOneLink,
    menuButtonText: 'Alle onderwerpen',
    menuButtonTextForHide: 'Verberg onderwerpen menu',
    menuButtonTextForShow: 'Laat onderwerpen menu zien',
    navigationLabel: 'Navigatie',
  },
}

export const WithDifferentBranding: PageHeaderStory = {
  args: {
    brandName: 'Voorbeeld',
    children: CollapsibleMenuWithOneLink,
    logoBrand: {
      label: 'Gemeente logo',
      svg: ExampleLogo,
    },
    menuButtonIcon: PlusIcon,
    style: {
      '--ams-logo-block-size': 'clamp(1.125rem, 1.0536rem + 0.3571vw, 1.375rem)',
      '--ams-logo-min-block-size': '1.125rem',
    } as CSSProperties,
  },
}
