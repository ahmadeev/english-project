import type { ReactNode } from 'react'
import { Card } from '../Card/Card.tsx'
import styles from './ChartFrame.module.css'

interface ChartFrameProps {
  title: string
  description: string
  children: ReactNode
}

export function ChartFrame({
  children,
  description,
  title,
}: ChartFrameProps) {
  return (
    <Card className={styles.chartFrame}>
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
