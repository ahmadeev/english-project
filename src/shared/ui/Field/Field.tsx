import type { ReactNode } from 'react'
import styles from './Field.module.css'

interface FieldProps {
  label: string
  children: ReactNode
  hint?: string
  invalid?: boolean
}

export function Field({ children, hint, invalid = false, label }: FieldProps) {
  return (
    <label className={styles.field}>
      <span className={styles.field__label}>{label}</span>
      {children}
      {hint ? (
        <span
          className={invalid ? styles.field__hintInvalid : styles.field__hint}
        >
          {hint}
        </span>
      ) : null}
    </label>
  )
}
