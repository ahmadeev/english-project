import type { ReactNode } from 'react'
import { useEffect } from 'react'
import { Button } from '../Button/Button.tsx'
import styles from './Dialog.module.css'

interface DialogProps {
  children: ReactNode
  description?: string
  isOpen: boolean
  onClose: () => void
  title: string
}

export function Dialog({
  children,
  description,
  isOpen,
  onClose,
  title,
}: DialogProps) {
  useEffect(() => {
    if (!isOpen) {
      return
    }

    const previousBodyOverflow = document.body.style.overflow
    const previousBodyPaddingRight = document.body.style.paddingRight
    const previousHtmlOverflow = document.documentElement.style.overflow
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = previousBodyOverflow
      document.body.style.paddingRight = previousBodyPaddingRight
      document.documentElement.style.overflow = previousHtmlOverflow
    }
  }, [isOpen, onClose])

  if (!isOpen) {
    return null
  }

  return (
    <div
      aria-modal="true"
      className={styles.dialog}
      onClick={onClose}
      role="dialog"
    >
      <div
        className={styles.dialog__panel}
        onClick={(event) => {
          event.stopPropagation()
        }}
      >
        <div className={styles.dialog__header}>
          <div>
            <p className={styles.dialog__eyebrow}>Action</p>
            <h2 className={styles.dialog__title}>{title}</h2>
            {description ? (
              <p className={styles.dialog__description}>{description}</p>
            ) : null}
          </div>
          <Button
            className={styles.dialog__close}
            onClick={onClose}
            size="sm"
            tone="neutral"
            variant="ghost"
          >
            Close
          </Button>
        </div>

        <div className={styles.dialog__body}>{children}</div>
      </div>
    </div>
  )
}
