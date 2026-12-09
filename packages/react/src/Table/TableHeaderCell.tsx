/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { ForwardedRef, PropsWithChildren, ThHTMLAttributes } from 'react'

import { clsx } from 'clsx'
import { forwardRef } from 'react'

import type { tableCellAlignOptions, tableCellAlignVerticalOptions } from './TableCell'

type TableHeaderCellAlign = (typeof tableCellAlignOptions)[number]
type TableHeaderCellAlignVertical = (typeof tableCellAlignVerticalOptions)[number]

export type TableHeaderCellProps = {
  /** The horizontal alignment of the cell’s content. */
  readonly align?: TableHeaderCellAlign
  /** The vertical alignment of the cell’s content. */
  readonly alignVertical?: TableHeaderCellAlignVertical
} & Readonly<PropsWithChildren<Omit<ThHTMLAttributes<HTMLTableCellElement>, 'align'>>>

/**
 * A header cell within a Table that labels a column or row.
 *
 * @see {@link https://designsystem.amsterdam/?path=/docs/components-containers-table--docs Table docs at Amsterdam Design System}
 */
export const TableHeaderCell = forwardRef(
  (
    { align, alignVertical, children, className, ...restProps }: TableHeaderCellProps,
    ref: ForwardedRef<HTMLTableCellElement>,
  ) => (
    <th
      {...restProps}
      className={clsx(
        'ams-table__header-cell',
        align && `ams-table__header-cell--align-${align}`,
        alignVertical && `ams-table__header-cell--align-vertical-${alignVertical}`,
        className,
      )}
      ref={ref}
    >
      {children}
    </th>
  ),
)

TableHeaderCell.displayName = 'Table.HeaderCell'
