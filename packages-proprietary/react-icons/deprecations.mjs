/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

// @ts-check

// Icons whose component is deprecated, by file basename (e.g. `TrashBin`,
// exported as `TrashBinIcon`). Adds an `@deprecated` comment to the component.
/** @type {Record<string, { removeOnOrAfter: string; replacement: string }>} */
export const deprecatedIcons = {
  Bell: { removeOnOrAfter: '2026-07-09', replacement: 'Notification' },
  BellFill: { removeOnOrAfter: '2026-07-09', replacement: 'NotificationFill' },
  CheckMarkCircle: { removeOnOrAfter: '2026-05-01', replacement: 'Success' },
  CheckMarkCircleFill: { removeOnOrAfter: '2026-05-01', replacement: 'SuccessFill' },
  Cogwheel: { removeOnOrAfter: '2026-05-01', replacement: 'Settings' },
  CogwheelFill: { removeOnOrAfter: '2026-05-01', replacement: 'SettingsFill' },
  HandWithEuroCoin: { removeOnOrAfter: '2026-05-01', replacement: 'PersonsWithEuroCoin' },
  Pencil: { removeOnOrAfter: '2027-04-25', replacement: 'Edit' },
  PencilFill: { removeOnOrAfter: '2027-04-25', replacement: 'EditFill' },
  PersonCircle: { removeOnOrAfter: '2026-07-09', replacement: 'UserAccount' },
  PersonCircleFill: { removeOnOrAfter: '2026-07-09', replacement: 'UserAccountFill' },
  TrashBin: { removeOnOrAfter: '2026-07-09', replacement: 'Delete' },
  TrashBinFill: { removeOnOrAfter: '2026-07-09', replacement: 'DeleteFill' },
}

// Deprecated re-exports that alias an icon under another name, keyed by alias.
/** @type {Record<string, { comment: string; icon: string }>} */
export const deprecatedAliases = {
  LinkedinIcon: {
    comment:
      'This icon misspells the brand as ‘Linkedin’, with a lowercase ‘i’. Use ‘LinkedInIcon’ instead. Will be removed on or after 2026-05-01.',
    icon: 'LinkedIn',
  },
}

// Fail the build on a malformed removal date.
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/
// Split, so the removal date guard only finds real placeholders.
const placeholderDate = ['NEXT', 'REMOVAL', 'DATE'].join('_')

for (const [iconName, { removeOnOrAfter }] of Object.entries(deprecatedIcons)) {
  if (!ISO_DATE.test(removeOnOrAfter) && removeOnOrAfter !== placeholderDate) {
    throw new Error(
      `deprecatedIcons.${iconName}: ‘removeOnOrAfter’ must be a YYYY-MM-DD date or ‘${placeholderDate}’, got ‘${removeOnOrAfter}’.`,
    )
  }
}

/**
 * Builds the `@deprecated` JSDoc comment for an icon, or `undefined` if it is not deprecated.
 *
 * @param {string} iconName File basename of the icon, e.g. `TrashBin`.
 */
export const deprecatedIconComment = (iconName) => {
  const deprecation = deprecatedIcons[iconName]

  if (!deprecation) return undefined

  return [
    '/**',
    ` * @deprecated The ‘${iconName}’ icon will be removed on or after ${deprecation.removeOnOrAfter}.`,
    ` * Use ‘${deprecation.replacement}’ instead.`,
    ' */',
  ].join('\n')
}
