import type { ReactNode } from 'react'
import { createContext, useContext, useState } from 'react'

interface PerformanceModeContextValue {
  isPerformanceMode: boolean
  togglePerformanceMode: () => void
}

const PerformanceModeContext =
  createContext<PerformanceModeContextValue | null>(null)

interface PerformanceModeProviderProps {
  children: ReactNode
}

export function PerformanceModeProvider({
  children,
}: PerformanceModeProviderProps) {
  const [isPerformanceMode, setIsPerformanceMode] = useState(false)

  return (
    <PerformanceModeContext.Provider
      value={{
        isPerformanceMode,
        togglePerformanceMode: () => {
          setIsPerformanceMode((currentValue) => !currentValue)
        },
      }}
    >
      {children}
    </PerformanceModeContext.Provider>
  )
}

export function usePerformanceMode() {
  const context = useContext(PerformanceModeContext)

  if (!context) {
    throw new Error(
      'usePerformanceMode must be used within PerformanceModeProvider',
    )
  }

  return context
}
