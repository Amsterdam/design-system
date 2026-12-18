/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { AnchorHTMLAttributes, ElementType, ForwardedRef, PropsWithChildren } from 'react'

import { clsx } from 'clsx'
import { forwardRef } from 'react'

import type { BadgeProps } from '../Badge/Badge'
import type { IconProps } from '../Icon/Icon'

import { Badge } from '../Badge/Badge'
import { Icon } from '../Icon/Icon'

export type TabNavigationLinkProps = {
  /** A badge to display after the link text. */
  readonly badge?: Pick<BadgeProps, 'color' | 'label'>
  /** An icon to display before the link text. */
  readonly icon?: IconProps['svg']
  /**
   * The React component or intrinsic element to use for the link.
   * Refs are forwarded only to a plain anchor (the default, or `linkComponent="a"`), not to any other `linkComponent`.
   */
  readonly linkComponent?: ElementType
} & Readonly<PropsWithChildren<AnchorHTMLAttributes<HTMLAnchorElement>>>

/**
 * A tab link within a Tab Navigation.
 *
 * @see {@link https://designsystem.amsterdam/?path=/docs/components-navigation-tab-navigation--docs Tab Navigation docs at Amsterdam Design System}
 */
export const TabNavigationLink = forwardRef(
  (
    { badge, children, className, icon, linkComponent, ...restProps }: TabNavigationLinkProps,
    ref: ForwardedRef<HTMLAnchorElement>,
  ) => {
    const Tag = linkComponent || 'a'

    return (
      <li className="ams-tab-navigation__item">
        <Tag
          {...restProps}
          className={clsx('ams-tab-navigation__link', className)}
          {...((!linkComponent || linkComponent === 'a') && { ref })}
        >
          {icon && <Icon svg={icon} />}
          <span className="ams-tab-navigation__link-label-wrapper">
            <span aria-hidden="true" className="ams-tab-navigation__link-label-hidden" hidden>
              {children}
            </span>
            <span className="ams-tab-navigation__link-label">{children}</span>
          </span>
          {badge && <Badge {...badge} />}
        </Tag>
      </li>
    )
  },
)

TabNavigationLink.displayName = 'TabNavigation.Link'
