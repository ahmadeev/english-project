import type { ReactNode } from 'react'
import { QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import { GlobalFiltersProvider } from '../../features/filters/model/GlobalFiltersContext.tsx'
import { PerformanceModeProvider } from '../../features/performance-mode/model/PerformanceModeContext.tsx'
import { queryClient } from './queryClient.ts'

interface AppProvidersProps {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <PerformanceModeProvider>
          <GlobalFiltersProvider>{children}</GlobalFiltersProvider>
        </PerformanceModeProvider>
      </QueryClientProvider>
    </BrowserRouter>
  )
}
