/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { ForwardedRef, PropsWithChildren, TdHTMLAttributes } from 'react'

import { clsx } from 'clsx'
import { forwardRef } from 'react'

export const tableCellAlignOptions = ['center', 'end'] as const
type TableCellAlign = (typeof tableCellAlignOptions)[number]

export const tableCellAlignVerticalOptions = ['center', 'end'] as const
type TableCellAlignVertical = (typeof tableCellAlignVerticalOptions)[number]

export type TableCellProps = {
  /** The horizontal alignment of the cell’s content. */
  readonly align?: TableCellAlign
  /** The vertical alignment of the cell’s content. */
  readonly alignVertical?: TableCellAlignVertical
} & Readonly<PropsWithChildren<Omit<TdHTMLAttributes<HTMLTableCellElement>, 'align'>>>

/**
 * A data cell within a Table row.
 *
 * @see {@link https://designsystem.amsterdam/?path=/docs/components-containers-table--docs Table docs at Amsterdam Design System}
 */
export const TableCell = forwardRef(
  (
    { align, alignVertical, children, className, ...restProps }: TableCellProps,
    ref: ForwardedRef<HTMLTableCellElement>,
  ) => (
    <td
      {...restProps}
      className={clsx(
        'ams-table__cell',
        align && `ams-table__cell--align-${align}`,
        alignVertical && `ams-table__cell--align-vertical-${alignVertical}`,
        className,
      )}
      ref={ref}
    >
      {children}
    </td>
  ),
)

TableCell.displayName = 'Table.Cell'
