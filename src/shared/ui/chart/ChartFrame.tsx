import type { ReactNode } from 'react'
import { cx } from '../../lib/cx.ts'
import { Card } from '../Card/Card.tsx'
import styles from './ChartFrame.module.css'

interface ChartFrameProps {
  className?: string
  title: string
  description: string
  children: ReactNode
}

export function ChartFrame({
  children,
  className,
  description,
  title,
}: ChartFrameProps) {
  return (
    <Card className={cx(styles.chartFrame, className)}>
      <header className={styles.chartFrame__header}>
        <div>
          <p className={styles.chartFrame__eyebrow}>Visualization</p>
          <h3 className={styles.chartFrame__title}>{title}</h3>
        </div>
        <p className={styles.chartFrame__description}>{description}</p>
      </header>
      {children}
    </Card>
  )
}
