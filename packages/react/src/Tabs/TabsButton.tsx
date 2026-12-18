/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { ButtonHTMLAttributes, ForwardedRef, MouseEvent, PropsWithChildren } from 'react'

import { clsx } from 'clsx'
import { forwardRef, startTransition, useContext } from 'react'

import type { BadgeProps } from '../Badge/Badge'
import type { IconProps } from '../Icon/Icon'

import { Badge } from '../Badge/Badge'
import { Icon } from '../Icon/Icon'
import { TabsContext } from './TabsContext'

export type TabsButtonProps = {
  /** The identifier of the corresponding tab panel. */
  readonly 'aria-controls': string
  /** A badge to display after the tab text. */
  readonly badge?: Pick<BadgeProps, 'color' | 'label'>
  /** An icon to display before the tab text. */
  readonly icon?: IconProps['svg']
} & Readonly<PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>>>

/**
 * A tab button that reveals its associated panel when activated.
 *
 * @see {@link https://designsystem.amsterdam/?path=/docs/components-containers-tabs--docs Tabs docs at Amsterdam Design System}
 */
export const TabsButton = forwardRef(
  (
    { 'aria-controls': ariaControls, badge, children, className, icon, onClick, ...restProps }: TabsButtonProps,
    ref: ForwardedRef<HTMLButtonElement>,
  ) => {
    const { activeTabId, updateTab } = useContext(TabsContext)

    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event)

      // Allow preventDefault to stop the tab from updating
      if (event.defaultPrevented) return

      startTransition(() => {
        updateTab(ariaControls)
      })
    }

    return (
      <button
        {...restProps}
        aria-controls={ariaControls}
        aria-selected={activeTabId === ariaControls}
        className={clsx('ams-tabs__button', className)}
        id={`button-${ariaControls}`}
        onClick={handleClick}
        ref={ref}
        role="tab"
        tabIndex={activeTabId === ariaControls ? 0 : -1}
        type="button"
      >
        {icon && <Icon svg={icon} />}
        <span className="ams-tabs__button-label-wrapper">
          <span aria-hidden="true" className="ams-tabs__button-label-hidden">
            {children}
          </span>
          <span className="ams-tabs__button-label">{children}</span>
        </span>
        {badge && <Badge {...badge} />}
      </button>
    )
  },
)

TabsButton.displayName = 'Tabs.Button'
