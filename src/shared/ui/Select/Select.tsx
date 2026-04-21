import { useEffect, useId, useRef, useState } from 'react'
import { cx } from '../../lib/cx.ts'
import styles from './Select.module.css'

export interface SelectOption {
  label: string
  value: string
}

export interface SelectChangeEvent {
  target: {
    value: string
  }
}

interface SelectProps {
  className?: string
  disabled?: boolean
  id?: string
  invalid?: boolean
  name?: string
  onChange?: (event: SelectChangeEvent) => void
  options: SelectOption[]
  size?: 'sm' | 'md'
  value: string
}

export function Select({
  className,
  disabled = false,
  id,
  invalid = false,
  name,
  onChange,
  options,
  size = 'md',
  value,
}: SelectProps) {
  const panelId = useId().replaceAll(':', '')
  const rootRef = useRef<HTMLDivElement>(null)
  const [isOpen, setIsOpen] = useState(false)
  const selectedOption =
    options.find((option) => option.value === value) ?? options[0]

  useEffect(() => {
    if (disabled) {
      setIsOpen(false)
    }
  }, [disabled])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    function handlePointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    window.addEventListener('mousedown', handlePointerDown)
    window.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('mousedown', handlePointerDown)
      window.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  function handleSelect(nextValue: string) {
    onChange?.({
      target: {
        value: nextValue,
      },
    })
    setIsOpen(false)
  }

  return (
    <div
      className={cx(
        styles.select,
        styles[`select_size_${size}`],
        isOpen && styles.select_open,
        invalid && styles.select_invalid,
        disabled && styles.select_disabled,
        className,
      )}
      ref={rootRef}
    >
      {name ? <input name={name} type="hidden" value={value} /> : null}
      <button
        aria-controls={panelId}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={styles.select__trigger}
        disabled={disabled}
        id={id}
        onClick={() => {
          setIsOpen((currentState) => !currentState)
        }}
        type="button"
      >
        <span className={styles.select__value}>{selectedOption?.label ?? value}</span>
        <span
          aria-hidden="true"
          className={cx(
            styles.select__chevron,
            isOpen && styles.select__chevron_open,
          )}
        />
      </button>

      <div
        aria-hidden={!isOpen}
        className={cx(
          styles.select__panel,
          isOpen && styles.select__panel_open,
        )}
        id={panelId}
        role="listbox"
      >
        {options.map((option) => {
          const isSelected = option.value === value

          return (
            <button
              aria-selected={isSelected}
              className={cx(
                styles.select__option,
                isSelected && styles.select__option_selected,
              )}
              key={option.value}
              onClick={() => {
                handleSelect(option.value)
              }}
              role="option"
              tabIndex={isOpen ? 0 : -1}
              type="button"
            >
              <span>{option.label}</span>
              {isSelected ? (
                <span className={styles.select__optionMark}>Selected</span>
              ) : null}
            </button>
          )
        })}
      </div>
    </div>
  )
}
