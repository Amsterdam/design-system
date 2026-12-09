/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { ForwardedRef, HTMLAttributes } from 'react'

import { clsx } from 'clsx'
import { forwardRef, useId } from 'react'

export type ProgressBarProps = {
  /** Changes the colours for visibility on a light or dark background. */
  readonly color?: 'contrast' | 'inverse'
  /**
   * The value that represents 100% progress.
   */
  readonly max: number
  /**
   * A description of the progress, such as '4 van de 10 stappen'.
   * This is not calculated from `value` and `max` and must be provided separately.
   */
  readonly text: string
  /**
   * The current progress value.
   */
  readonly value: number
} & Readonly<Omit<HTMLAttributes<HTMLDivElement>, 'children'>>

/**
 * A bar that shows how far a user has progressed through a process, such as a form.
 *
 * @see {@link https://designsystem.amsterdam/?path=/docs/components-feedback-progress-bar--docs ProgressBar docs at Amsterdam Design System}
 */
export const ProgressBar = forwardRef(
  ({ className, color, max, text, value, ...restProps }: ProgressBarProps, ref: ForwardedRef<HTMLDivElement>) => {
    const fraction = max > 0 ? Math.min(Math.max(value / max, 0), 1) : 0
    const textId = useId()

    return (
      <div
        {...restProps}
        className={clsx('ams-progress-bar', color && `ams-progress-bar--${color}`, className)}
        ref={ref}
      >
        <p aria-hidden className="ams-progress-bar__text" id={textId}>
          {text}
        </p>
        <div className="ams-progress-bar__track">
          <progress
            aria-labelledby={textId}
            className={clsx('ams-progress-bar-progress', 'ams-visually-hidden')}
            max={max}
            value={value}
          ></progress>
          <div aria-hidden className="ams-progress-bar__fill" style={{ transform: `scaleX(${fraction})` }} />
        </div>
      </div>
    )
  },
)

ProgressBar.displayName = 'ProgressBar'
