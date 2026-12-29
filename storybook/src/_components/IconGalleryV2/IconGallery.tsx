/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { FormEvent } from 'react'

import { Badge, Icon, SearchField } from '@amsterdam/design-system-react'
import * as Icons from '@amsterdam/design-system-react-icons/src'
import { useState } from 'react'

import { iconMetadata } from '../../../../packages-proprietary/assets/icons'

import './icon-gallery.css'

type IconName = keyof typeof Icons

type IconGalleryProps = {
  readonly excludeIcons?: Set<IconName> | IconName[]
  readonly icons?: Set<IconName> | IconName[]
}

const groupIcons = (icons: IconName[]) => {
  const groupedIcons: {
    [key: string]: { filled?: IconName; outline?: IconName }
  } = {}

  icons.forEach((key) => {
    const iconName = key.replace('Fill', '')

    if (!groupedIcons[iconName]) {
      groupedIcons[iconName] = {}
    }

    if (key.includes('Fill')) {
      groupedIcons[iconName].filled = key
    } else {
      groupedIcons[iconName].outline = key
    }
  })

  return groupedIcons
}

const normalizeIconName = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, '')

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
  const [selectedIcon, setSelectedIcon] = useState<IconName | null>(null)

  const allIcons = Object.keys(Icons) as IconName[]

  const iconsSet = toSet(icons)
  const excludeIconsSet = toSet(excludeIcons)

  // If 'icons' is provided, start with only those; otherwise, use all
  let filteredIcons = iconsSet ? allIcons.filter((icon) => iconsSet.has(icon)) : allIcons

  // If 'excludeIcons' is provided, remove those from the list
  if (excludeIconsSet) {
    filteredIcons = filteredIcons.filter((icon) => !excludeIconsSet.has(icon))
  }

  const groupedIcons = groupIcons(filteredIcons)

  // Only keep icons whose name contains the submitted query, then sort alphabetically
  const normalizedQuery = normalizeIconName(query)

  const sortedIcons = Object.keys(groupedIcons)
    .filter((iconName) => normalizeIconName(iconName.substring(0, iconName.length - 4)).includes(normalizedQuery))
    .sort((a, b) => a.localeCompare(b))

  const getMetadata = (iconName: string) =>
    iconMetadata.find(
      (metadata) => normalizeIconName(metadata.name) === normalizeIconName(iconName.substring(0, iconName.length - 4)),
    )

  const selectedGroup = selectedIcon ? groupedIcons[selectedIcon] : undefined
  const selectedMetadata = selectedIcon ? getMetadata(selectedIcon) : undefined
  const replacementName = selectedMetadata?.deprecatedBy

  // Only render the icon badges when at least one badge will show
  const hasBadges = selectedMetadata?.deprecated

  // Only render the icon information when at least one section will show
  const hasInformation =
    (selectedMetadata?.category && selectedMetadata.category.length > 0) ||
    (selectedMetadata?.aliases && selectedMetadata.aliases.length > 0) ||
    (selectedMetadata?.requireVisibleLabel && selectedMetadata.requireVisibleLabel.length > 0) ||
    selectedMetadata?.directional

  const replacementIcon = replacementName
    ? (Object.keys(groupedIcons).find(
        (key) => normalizeIconName(key.substring(0, key.length - 4)) === normalizeIconName(replacementName),
      ) as IconName | undefined)
    : undefined

  const status = query ? `${sortedIcons.length} icon(s) found for ‘${query}’` : ''

  return (
    <div className="_ams-icon-gallery-v2">
      <div className="_ams-icon-gallery-v2-search">
        <SearchField onSubmit={handleSearch}>
          <SearchField.Input label="Search an icon by name" name="search-box" placeholder="Search for icons..." />
          <SearchField.Button>Search</SearchField.Button>
        </SearchField>

        <p className="ams-visually-hidden" role="status">
          {status}
        </p>
      </div>

      <div className="_ams-icon-gallery-v2-results sb-unstyled">
        {sortedIcons.length === 0 ? (
          <p className="_ams-icon-gallery-v2-results__empty">{`No icons were found that use '${query}' in their name.`}</p>
        ) : (
          sortedIcons.map((iconName) => (
            <button
              aria-pressed={selectedIcon === iconName}
              className="_ams-icon-gallery-v2-results__item"
              key={iconName}
              onClick={() => setSelectedIcon(iconName)}
              type="button"
            >
              <div className="_ams-icon-gallery-v2-results__icons">
                {groupedIcons[iconName].outline && (
                  <Icon size="heading-2" svg={Icons[groupedIcons[iconName].outline!]} />
                )}
                {groupedIcons[iconName].filled && <Icon size="heading-2" svg={Icons[groupedIcons[iconName].filled!]} />}
              </div>
              <p className="_ams-icon-gallery-v2-results__name">{iconName.substring(0, iconName.length - 4)}</p>
            </button>
          ))
        )}
      </div>

      <div
        aria-hidden={!selectedIcon}
        aria-label="Icon information"
        className="_ams-icon-gallery-v2-details sb-unstyled"
      >
        {selectedIcon && selectedGroup ? (
          <div className="_ams-icon-gallery-v2-details__selected">
            <div className="_ams-icon-gallery-v2-details__preview">
              <div className="_ams-icon-gallery-v2-details__icons">
                {selectedGroup.outline && <Icon size="heading-1" svg={Icons[selectedGroup.outline]} />}
                {selectedGroup.filled && <Icon size="heading-1" svg={Icons[selectedGroup.filled]} />}
              </div>

              <h2 className="_ams-icon-gallery-v2-details__preview-name">
                {selectedMetadata?.name ?? selectedIcon.substring(0, selectedIcon.length - 4)}
              </h2>
            </div>

            {selectedMetadata ? (
              <>
                {hasBadges && (
                  <div className="_ams-icon-gallery-v2-details__badges">
                    {selectedMetadata.deprecated && <Badge color="red" label="Deprecated" />}

                    {selectedMetadata.deprecatedBy && (
                      <section>
                        <h3 className="_ams-icon-gallery-v2-details__information-title">Replacement icon:</h3>
                        <p className="_ams-icon-gallery-v2-details__information-content">
                          {replacementIcon ? (
                            <button
                              className="_ams-icon-gallery-v2-details__replacement"
                              onClick={() => {
                                setSelectedIcon(replacementIcon)
                              }}
                              type="button"
                            >
                              {replacementName}
                            </button>
                          ) : (
                            replacementName
                          )}
                        </p>
                      </section>
                    )}
                  </div>
                )}

                {hasInformation && (
                  <div className="_ams-icon-gallery-v2-details__information">
                    {selectedMetadata.aliases && selectedMetadata.aliases.length > 0 && (
                      <section>
                        <h3 className="_ams-icon-gallery-v2-details__information-title">Aliases:</h3>
                        <p className="_ams-icon-gallery-v2-details__information-content">
                          {selectedMetadata.aliases.join(', ')}
                        </p>
                      </section>
                    )}

                    {selectedMetadata.category && (
                      <section>
                        <h3 className="_ams-icon-gallery-v2-details__information-title">Category:</h3>
                        <p className="_ams-icon-gallery-v2-details__information-content">{selectedMetadata.category}</p>
                      </section>
                    )}

                    {selectedMetadata.requireVisibleLabel && (
                      <section>
                        <h3 className="_ams-icon-gallery-v2-details__information-title">Displaying a label:</h3>
                        <p className="_ams-icon-gallery-v2-details__information-content">
                          {selectedMetadata.requireVisibleLabel}
                        </p>
                      </section>
                    )}

                    {selectedMetadata.directional && (
                      <section>
                        <h3 className="_ams-icon-gallery-v2-details__information-title">
                          <abbr title="right to left writing direction, e.g. Arabic or Hebrew">Mirrors in RTL:</abbr>
                        </h3>
                        <p className="_ams-icon-gallery-v2-details__information-content">Yes</p>
                      </section>
                    )}
                  </div>
                )}
              </>
            ) : (
              <p className="_ams-icon-gallery-v2-details__empty">
                No additional information is available for this icon.
              </p>
            )}
          </div>
        ) : (
          <div className="_ams-icon-gallery-v2-details__unselected">
            <h3 className="_ams-icon-gallery-v2-details__unselected-title">Icon details</h3>
            <p className="_ams-icon-gallery-v2-details__unselected-content">
              Select an icon to view information and details.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
