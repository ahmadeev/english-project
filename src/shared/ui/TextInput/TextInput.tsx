import type { InputHTMLAttributes } from 'react'
import { cx } from '../../lib/cx.ts'
import styles from './TextInput.module.css'

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean
}

export function TextInput({
  className,
  invalid = false,
  ...props
}: TextInputProps) {
  return (
    <input
      {...props}
      className={cx(styles.textInput, invalid && styles.textInput_invalid, className)}
    />
  )
}
