/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { FormEvent } from 'react'

import { Icon, SearchField } from '@amsterdam/design-system-react'
import * as Icons from '@amsterdam/design-system-react-icons/src'
import { useState } from 'react'

import './icon-gallery.css'

type IconName = keyof typeof Icons

type IconGalleryProps = {
  readonly excludeIcons?: Set<IconName> | IconName[]
  readonly icons?: Set<IconName> | IconName[]
}

const normalizeSearchTerm = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, '')

const toSet = (value?: Set<IconName> | IconName[]): Set<IconName> | undefined => {
  if (!value) return undefined
  return value instanceof Set ? value : new Set(value)
}

export const IconGallery = ({ excludeIcons, icons }: IconGalleryProps) => {
  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = new FormData(event.currentTarget).get('search-box')
    setQuery(typeof value === 'string' ? value.trim() : '')
  }

  const [query, setQuery] = useState('')

  const allIcons = Object.keys(Icons) as IconName[]

  const iconsSet = toSet(icons)
  const excludeIconsSet = toSet(excludeIcons)

  // If 'icons' is provided, start with only those; otherwise, use all
  let filteredIcons = iconsSet ? allIcons.filter((icon) => iconsSet.has(icon)) : allIcons

  // If 'excludeIcons' is provided, remove those from the list
  if (excludeIconsSet) {
    filteredIcons = filteredIcons.filter((icon) => !excludeIconsSet.has(icon))
  }

  // Only keep icons whose name contains the submitted query, then sort alphabetically
  const normalizedQuery = normalizeSearchTerm(query)
  const sortedIcons = filteredIcons
    .filter((iconName) => normalizeSearchTerm(iconName.substring(0, iconName.length - 4)).includes(normalizedQuery))
    .sort((a, b) => a.localeCompare(b))

  const status = query ? `${sortedIcons.length} icon(s) found for ‘${query}’` : ''

  return (
    <>
      <SearchField onSubmit={handleSearch}>
        <SearchField.Input label="Search an icon by name" name="search-box" placeholder="Search for icons..." />
        <SearchField.Button>Search</SearchField.Button>
      </SearchField>

      <p className="ams-visually-hidden" role="status">
        {status}
      </p>

      <div className="_ams-icon-gallery-v2 sb-unstyled">
        {sortedIcons.length === 0 ? (
          <p className="_ams-icon-gallery-v2__empty">
            No icons were found that use <b>{query}</b> in their name.
          </p>
        ) : (
          sortedIcons.map((iconName) => (
            <div className="_ams-icon-gallery-v2__item" key={iconName}>
              <div className="_ams-icon-gallery-v2__icons">
                <Icon size="heading-2" svg={Icons[iconName]} />
              </div>
              <p className="_ams-icon-gallery-v2__name">{iconName.substring(0, iconName.length - 4)}</p>
            </div>
          ))
        )}
      </div>
    </>
  )
}
