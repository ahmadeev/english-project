import type { SelectHTMLAttributes } from 'react'
import { cx } from '../../lib/cx.ts'
import styles from './Select.module.css'

export interface SelectOption {
  label: string
  value: string
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: SelectOption[]
  invalid?: boolean
  size?: 'sm' | 'md'
}

export function Select({
  className,
  invalid = false,
  options,
  size = 'md',
  ...props
}: SelectProps) {
  return (
    <select
      {...props}
      className={cx(
        styles.select,
        styles[`select_size_${size}`],
        invalid && styles.select_invalid,
        className,
      )}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}
