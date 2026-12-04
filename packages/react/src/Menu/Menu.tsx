/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { ElementType, HTMLAttributes, PropsWithChildren } from 'react'

import { clsx } from 'clsx'
import { forwardRef, useId } from 'react'

import { MenuLink } from './MenuLink'

export type MenuProps = {
  /**
   * A name for this menu, which screen readers will announce.
   * Only applies to the `inWideWindow` appearance: otherwise, the menu is in the Page Header, which ensures accessibility itself.
   * @default Hoofdmenu
   */
  readonly accessibleName?: string
  /** Shows the component as a sidebar on wide windows and hides it on narrower windows unless `open` is true. */
  readonly inWideWindow?: boolean
  /** Shows the Menu on narrow and medium windows when `inWideWindow` is set. */
  readonly open?: boolean
} & Readonly<PropsWithChildren<HTMLAttributes<HTMLElement>>>

export const MenuRoot = forwardRef<HTMLElement, MenuProps>(
  ({ accessibleName = 'Hoofdmenu', children, className, inWideWindow, open, ...restProps }, ref) => {
    const Tag = (inWideWindow ? 'nav' : 'div') as ElementType

    const accessibleLabelId = useId()

    return (
      <Tag
        {...restProps}
        aria-labelledby={inWideWindow ? accessibleLabelId : undefined}
        className={clsx('ams-menu', inWideWindow && `ams-menu--in-wide-window`, open && 'ams-menu--open', className)}
        ref={ref}
      >
        {inWideWindow && (
          <h2 className="ams-visually-hidden" id={accessibleLabelId}>
            {accessibleName}
          </h2>
        )}
        <ul className="ams-menu__list">{children}</ul>
      </Tag>
    )
  },
)

MenuRoot.displayName = 'Menu'

/**
 * A primary navigation leading to key areas of a website.
 *
 * @see {@link https://designsystem.amsterdam/?path=/docs/components-navigation-menu--docs Menu docs at Amsterdam Design System}
 */
export const Menu = Object.assign(MenuRoot, { Link: MenuLink })
