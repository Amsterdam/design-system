/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { ForwardedRef, HTMLAttributes } from 'react'

import { clsx } from 'clsx'
import { forwardRef } from 'react'

export type SpinnerProps = {
  /** Changes the ring colour for visibility on a light or dark background. */
  readonly color?: 'contrast' | 'inverse'
  /** Whether the Spinner container should be made square. */
  readonly square?: boolean
} & Readonly<Omit<HTMLAttributes<HTMLSpanElement>, 'aria-hidden' | 'children'>>

/**
 * A spinning circle that is used for a short or unknown amount of time when something on the page is loading.
 *
 * @see {@link https://designsystem.amsterdam/?path=/docs/components-feedback-spinner--docs Spinner docs at Amsterdam Design System}
 */
export const Spinner = forwardRef(
  ({ className, color, square, ...restProps }: SpinnerProps, ref: ForwardedRef<HTMLSpanElement>) => (
    <span
      {...restProps}
      aria-hidden
      className={clsx('ams-spinner', color && `ams-spinner--${color}`, square && 'ams-spinner--square', className)}
      ref={ref}
    />
  ),
)

Spinner.displayName = 'Spinner'
