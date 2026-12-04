/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { ButtonHTMLAttributes, ForwardedRef } from 'react'

import { clsx } from 'clsx'
import { forwardRef } from 'react'

import type { IconProps } from '../Icon/Icon'

import { Icon } from '../Icon/Icon'
import { PageHeaderMenuIcon } from './PageHeaderMenuIcon'

export type PageHeaderMenuButtonProps = {
  /** Hides the button on wide windows. */
  readonly hideOnWideWindow?: boolean
  /** An icon to display instead of the default menu icon. */
  readonly icon?: IconProps['svg']
  /** The text for screen readers when the button hides the menu. */
  readonly textForHide?: string
  /** The text for screen readers when the button shows the menu. */
  readonly textForShow?: string
} & Readonly<ButtonHTMLAttributes<HTMLButtonElement>>

/**
 * A button in the Page Header that controls the visibility of navigation.
 */
export const PageHeaderMenuButton = forwardRef(
  (
    {
      'aria-expanded': expanded = false,
      children = 'Menu',
      className,
      hideOnWideWindow,
      icon,
      textForHide = 'Verberg navigatiemenu',
      textForShow = 'Laat navigatiemenu zien',
      type = 'button',
      ...restProps
    }: PageHeaderMenuButtonProps,
    ref: ForwardedRef<HTMLButtonElement>,
  ) => {
    const isOpen = expanded === true || expanded === 'true'

    return (
      <li
        className={clsx(
          'ams-page-header__mega-menu-button-item',
          hideOnWideWindow && 'ams-page-header__mega-menu-button-item--hide-on-wide-window',
        )}
        hidden // Without CSS, the navigation stays visible and needs no toggle.
      >
        <button
          {...restProps}
          aria-expanded={expanded}
          className={clsx('ams-page-header__mega-menu-button', className)}
          ref={ref}
          type={type}
        >
          <span aria-hidden="true" className="ams-page-header__mega-menu-button-label">
            {children}
          </span>
          <span className="ams-visually-hidden">{isOpen ? textForHide : textForShow}</span>
          <Icon
            svg={
              icon ?? (
                <PageHeaderMenuIcon
                  className={clsx('ams-page-header__menu-icon', isOpen && 'ams-page-header__menu-icon--open')}
                />
              )
            }
          />
        </button>
      </li>
    )
  },
)

PageHeaderMenuButton.displayName = 'PageHeader.MenuButton'
