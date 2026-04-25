import { cx } from '../../lib/cx.ts'
import styles from './SortIcon.module.css'

export type SortIconDirection = 'asc' | 'desc' | 'inactive'

interface SortIconProps {
  direction: SortIconDirection
}

export function SortIcon({ direction }: SortIconProps) {
  return (
    <span
      aria-hidden="true"
      className={cx(styles.sortIcon, styles[`sortIcon_${direction}`])}
    />
  )
}
