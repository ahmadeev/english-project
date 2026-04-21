import type { ReactNode } from 'react'
import { Card } from '../Card/Card.tsx'
import styles from './PageState.module.css'

type PageStateTone = 'empty' | 'error' | 'restricted'

interface PageStateProps {
  title: string
  description: string
  tone?: PageStateTone
  action?: ReactNode
}

export function PageState({
  action,
  description,
  title,
  tone = 'empty',
}: PageStateProps) {
  return (
    <Card className={styles.pageState} tone={tone === 'error' ? 'tinted' : 'default'}>
      <p className={styles.pageState__eyebrow}>{tone}</p>
      <h2 className={styles.pageState__title}>{title}</h2>
      <p className={styles.pageState__description}>{description}</p>
      {action ? <div className={styles.pageState__action}>{action}</div> : null}
    </Card>
  )
}
