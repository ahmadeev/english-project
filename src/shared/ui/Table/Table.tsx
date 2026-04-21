import type { ReactNode, TableHTMLAttributes } from 'react'
import { cx } from '../../lib/cx.ts'
import styles from './Table.module.css'

interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  children: ReactNode
}

export function Table({ children, className, ...props }: TableProps) {
  return (
    <div className={styles.table__shell}>
      <table {...props} className={cx(styles.table, className)}>
        {children}
      </table>
    </div>
  )
}
