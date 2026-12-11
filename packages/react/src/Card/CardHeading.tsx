/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { ForwardedRef } from 'react'

import { clsx } from 'clsx'
import { forwardRef } from 'react'

import type { HeadingProps } from '../Heading/Heading'

import { Heading } from '../Heading/Heading'

/**
 * The heading within a Card, containing the link to the associated page if the Card has one.
 *
 * @see {@link https://designsystem.amsterdam/?path=/docs/components-navigation-card--docs Card docs at Amsterdam Design System}
 */
export const CardHeading = forwardRef(
  ({ children, className, size = 'level-3', ...restProps }: HeadingProps, ref: ForwardedRef<HTMLHeadingElement>) => (
    <Heading {...restProps} className={clsx('ams-card__heading', className)} ref={ref} size={size}>
      {children}
    </Heading>
  ),
)

CardHeading.displayName = 'Card.Heading'
