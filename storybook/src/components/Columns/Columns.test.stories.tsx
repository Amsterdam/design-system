/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Columns, LinkList } from '@amsterdam/design-system-react/src'
import { columnsCounts } from '@amsterdam/design-system-react/src/Columns/Columns'
import { expect, within } from 'storybook/test'

import { default as columnsMeta } from './Columns.stories'

const meta = {
  ...columnsMeta,
  title: 'Components/Layout/Columns',
} satisfies Meta<typeof Columns>

export default meta

type Story = StoryObj<typeof meta>

const items = [
  'Afval',
  'Bestuur en organisatie',
  'Atletiekgebouw met ruimte voor vergaderen, wedstrijdsecretariaat, 2 kleedkamers, invalidentoilet en ruimte voor scheidsrechters en EHBO',
  'Burgerzaken',
  'Leefomgeving',
  'Multifunctioneel verenigingsgebouw met 8 kleedkamers en sportkantine',
  'Ondernemen',
  'Parkeren',
  'Wonen, bouwen en verbouwen',
]

const list = (
  <ul>
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
)

export const Test: Story = {
  // Chromatic runs this in Chrome only, so it guards against regressions there, not against the Safari bug itself.
  play: async ({ canvasElement, step }) => {
    await step('Columns: keep link list items aligned and unbroken', async () => {
      await canvasElement.ownerDocument.fonts.ready

      const linkList = within(canvasElement.querySelector('.ams-link-list') as HTMLElement)
      const items = linkList.getAllByRole('listitem')
      const links = linkList.getAllByRole('link')
      const rects = items.map((item) => item.getBoundingClientRect())
      const firstTop = rects[0].top

      for (const [index, rect] of rects.entries()) {
        if (index === 0 || Math.abs(rect.left - rects[index - 1].left) > 1) {
          await expect(Math.abs(rect.top - firstTop)).toBeLessThan(1)
        }

        // An element split over two columns has a rectangle for each part, but only one bounding rectangle.
        await expect(items[index].getClientRects()).toHaveLength(1)
        await expect(links[index].getClientRects()).toHaveLength(1)

        const linkRect = links[index].getBoundingClientRect()

        await expect(linkRect.top).toBeGreaterThanOrEqual(rect.top)
        await expect(linkRect.bottom).toBeLessThanOrEqual(rect.bottom)
      }
    })
  },
  /*
   * Built by hand, because a generated matrix cannot produce the object form of `count`.
   * Chromatic snapshots a wide window: a number writes a `-medium` class, so the object shows the `-wide` one.
   */
  render: (args) => (
    <div className="_ams-tests-stack">
      <Columns {...args}>{list}</Columns>
      {columnsCounts.map((count) => (
        <Columns {...args} count={count} key={count}>
          {list}
        </Columns>
      ))}
      <Columns {...args} count={{ narrow: 1, medium: 2, wide: 3 }}>
        {list}
      </Columns>
      <Columns>
        <LinkList>
          {items.map((item) => (
            <LinkList.Link href="#" key={item}>
              {item}
            </LinkList.Link>
          ))}
        </LinkList>
      </Columns>
    </div>
  ),
  tags: ['!dev', '!autodocs', '!manifest'],
}
