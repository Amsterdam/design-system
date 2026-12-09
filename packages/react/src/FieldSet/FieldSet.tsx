/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { FieldsetHTMLAttributes, ForwardedRef, PropsWithChildren } from 'react'

import { clsx } from 'clsx'
import { forwardRef } from 'react'

import type { HintProps } from '../Hint/Hint'

import { Hint } from '../Hint/Hint'

export type FieldSetProps = {
  /**
   * Whether the fieldset is nested inside another fieldset.
   * This will show the legend in a lighter style.
   */
  readonly inFieldSet?: boolean
  /**
   * Whether the question the field set asks has a validation error.
   * Use this for a field set that asks one question, such as a list of checkboxes or radios.
   */
  readonly invalid?: boolean
  /** The text for the caption. */
  readonly legend: string
  /**
   * Render a level 1 heading in the legend.
   * Set this if the Field Set is the only content of the page.
   */
  readonly legendIsPageHeading?: boolean
} & HintProps &
  Readonly<PropsWithChildren<FieldsetHTMLAttributes<HTMLFieldSetElement>>>

/**
 * Groups a set of Radio buttons or Checkboxes, or other related form fields.
 *
 * @see {@link https://designsystem.amsterdam/?path=/docs/components-forms-field-set--docs Field Set docs at Amsterdam Design System}
 */
export const FieldSet = forwardRef(
  (
    {
      children,
      className,
      hint,
      inFieldSet,
      invalid,
      legend,
      legendIsPageHeading,
      optional,
      ...restProps
    }: FieldSetProps,
    ref: ForwardedRef<HTMLFieldSetElement>,
  ) => {
    const legendContent = (
      <>
        {legend} <Hint hint={hint} inFieldSet={inFieldSet} optional={optional} />
      </>
    )

    return (
      <fieldset
        {...restProps}
        className={clsx('ams-field-set', invalid && 'ams-field-set--invalid', className)}
        ref={ref}
      >
        <legend className={clsx('ams-field-set__legend', inFieldSet && 'ams-field-set__legend--in-fieldset')}>
          {legendIsPageHeading ? <h1 className="ams-field-set__heading">{legendContent}</h1> : legendContent}
        </legend>
        {children}
      </fieldset>
    )
  },
)

FieldSet.displayName = 'FieldSet'
