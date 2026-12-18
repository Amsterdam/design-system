/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { ForwardedRef, ProgressHTMLAttributes } from 'react'

import { clsx } from 'clsx'
import { forwardRef, useId } from 'react'

export type ProgressBarProps = {
  /**
   * The accessible name for the component.
   * Use this when no visible text describes the progress.
   * @default Voortgang
   */
  readonly accessibleName?: string
  /** The value that represents 100% progress. */
  readonly max: number
  /** The current progress value. */
  readonly value: number
} & Readonly<Omit<ProgressHTMLAttributes<HTMLProgressElement>, 'aria-label' | 'children' | 'max' | 'value'>>

/**
 * A bar that shows how much of a process with a known total is completed.
 *
 * @see {@link https://designsystem.amsterdam/?path=/docs/components-feedback-progress-bar--docs ProgressBar docs at Amsterdam Design System}
 */
export const ProgressBar = forwardRef(
  (
    {
      accessibleName,
      'aria-labelledby': ariaLabelledBy,
      className,
      hidden,
      max,
      style,
      value,
      ...restProps
    }: ProgressBarProps,
    ref: ForwardedRef<HTMLProgressElement>,
  ) => {
    const accessibleNameId = useId()
    const rendersAccessibleName = Boolean(accessibleName) || !ariaLabelledBy

    return (
      <div className={clsx('ams-progress-bar', className)} hidden={hidden} style={style}>
        {rendersAccessibleName && (
          <span className="ams-visually-hidden" id={accessibleNameId}>
            {accessibleName || 'Voortgang'}
          </span>
        )}
        <progress
          {...restProps}
          aria-labelledby={rendersAccessibleName ? accessibleNameId : ariaLabelledBy}
          className="ams-progress-bar__progress"
          max={max}
          ref={ref}
          value={value}
        />
      </div>
    )
  },
)

ProgressBar.displayName = 'ProgressBar'
