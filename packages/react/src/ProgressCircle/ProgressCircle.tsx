/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { ForwardedRef, HTMLAttributes } from 'react'

import { clsx } from 'clsx'
import { forwardRef, useId } from 'react'

const numberFormat = new Intl.NumberFormat('nl-NL')

export type ProgressCircleProps = {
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
  /** The size of the circle and the value inside it. */
  readonly size?: 'small' | 'large'
  /** The current progress value, shown inside the circle. */
  readonly value: number
} & Readonly<Omit<HTMLAttributes<HTMLDivElement>, 'children'>>

/**
 * A circle that shows how much of a process with a known total is completed, with the current value inside.
 *
 * @see {@link https://designsystem.amsterdam/?path=/docs/components-feedback-progress-circle--docs ProgressCircle docs at Amsterdam Design System}
 */
export const ProgressCircle = forwardRef(
  (
    {
      accessibleName,
      'aria-labelledby': ariaLabelledBy,
      className,
      color,
      max,
      size,
      value,
      ...restProps
    }: ProgressCircleProps,
    ref: ForwardedRef<HTMLDivElement>,
  ) => {
    const accessibleNameId = useId()
    const rendersAccessibleName = Boolean(accessibleName) || !ariaLabelledBy
    const clampedValue = Math.min(Math.max(value, 0), max)

    return (
      <div
        {...restProps}
        className={clsx(
          'ams-progress-circle',
          color && `ams-progress-circle--${color}`,
          size && `ams-progress-circle--${size}`,
          className,
        )}
        ref={ref}
      >
        {rendersAccessibleName && (
          <span className="ams-visually-hidden" id={accessibleNameId}>
            {accessibleName || 'Voortgang'}
          </span>
        )}
        <progress
          aria-labelledby={rendersAccessibleName ? accessibleNameId : ariaLabelledBy}
          className="ams-progress-circle__progress ams-visually-hidden"
          max={max}
          value={value}
        />
        <svg aria-hidden className="ams-progress-circle__svg" focusable="false">
          <circle className="ams-progress-circle__track" />
          <circle
            className="ams-progress-circle__fill"
            pathLength={max}
            strokeDasharray={`${clampedValue} ${max - clampedValue}`}
          />
        </svg>
        <span aria-hidden className="ams-progress-circle__value">
          {numberFormat.format(clampedValue)}
        </span>
      </div>
    )
  },
)

ProgressCircle.displayName = 'ProgressCircle'
