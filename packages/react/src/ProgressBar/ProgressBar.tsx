/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { ForwardedRef, HTMLAttributes } from 'react'

import { clsx } from 'clsx'
import { forwardRef, useId } from 'react'

export type ProgressBarProps = {
  /**
   * The accessible name for the component.
   * Use this when no visible text describes the progress.
   * @default Voortgang
   */
  readonly accessibleName?: string
  /** Changes the colours for visibility on a light or dark background. */
  readonly color?: 'contrast' | 'inverse'
  /** The value that represents 100% progress. */
  readonly max: number
  /** The current progress value. */
  readonly value: number
} & Readonly<Omit<HTMLAttributes<HTMLDivElement>, 'children'>>

/**
 * A bar that shows how much of a process with a known total is completed.
 *
 * @see {@link https://designsystem.amsterdam/?path=/docs/components-feedback-progress-bar--docs ProgressBar docs at Amsterdam Design System}
 */
export const ProgressBar = forwardRef(
  (
    { accessibleName, 'aria-labelledby': ariaLabelledBy, className, color, max, value, ...restProps }: ProgressBarProps,
    ref: ForwardedRef<HTMLDivElement>,
  ) => {
    // The progress element falls back to a maximum of 1 when `max` is 0 or less, so the fill does too.
    const fraction = Math.min(Math.max(value / (max > 0 ? max : 1), 0), 1)
    const accessibleNameId = useId()
    const rendersAccessibleName = Boolean(accessibleName) || !ariaLabelledBy

    return (
      <div
        {...restProps}
        className={clsx('ams-progress-bar', color && `ams-progress-bar--${color}`, className)}
        ref={ref}
      >
        {rendersAccessibleName && (
          <span className="ams-visually-hidden" id={accessibleNameId}>
            {accessibleName || 'Voortgang'}
          </span>
        )}
        <progress
          aria-labelledby={rendersAccessibleName ? accessibleNameId : ariaLabelledBy}
          className="ams-visually-hidden"
          max={max}
          value={value}
        />
        <div aria-hidden className="ams-progress-bar__fill" style={{ transform: `scaleX(${fraction})` }} />
      </div>
    )
  },
)

ProgressBar.displayName = 'ProgressBar'
