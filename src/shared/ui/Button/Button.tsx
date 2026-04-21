import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cx } from '../../lib/cx.ts'
import styles from './Button.module.css'

type ButtonVariant = 'solid' | 'ghost' | 'outline'
type ButtonSize = 'sm' | 'md'
type ButtonTone = 'primary' | 'neutral' | 'danger'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  tone?: ButtonTone
}

export function Button({
  children,
  className,
  disabled,
  loading = false,
  size = 'md',
  tone = 'primary',
  variant = 'solid',
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={cx(
        styles.button,
        styles[`button_variant_${variant}`],
        styles[`button_size_${size}`],
        styles[`button_tone_${tone}`],
        loading && styles.button_loading,
        className,
      )}
      disabled={disabled || loading}
    >
      {loading ? 'Working...' : children}
    </button>
  )
}
