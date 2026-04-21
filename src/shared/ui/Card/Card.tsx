import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../../lib/cx.ts'
import styles from './Card.module.css'

type CardTone = 'default' | 'tinted' | 'contrast'

interface CardProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
  tone?: CardTone
}

export function Card({
  children,
  className,
  tone = 'default',
  ...props
}: CardProps) {
  return (
    <section
      {...props}
      className={cx(styles.card, styles[`card_tone_${tone}`], className)}
    >
      {children}
    </section>
  )
}
