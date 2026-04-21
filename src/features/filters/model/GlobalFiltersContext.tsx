import type { ReactNode } from 'react'
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { resolveTimeRange } from '../../../shared/lib/timeRange.ts'
import type { GlobalFiltersContextValue, GlobalFiltersState } from './types.ts'

const GlobalFiltersContext = createContext<GlobalFiltersContextValue | null>(null)

function getInitialFilters(searchParams: URLSearchParams): GlobalFiltersState {
  return {
    timeRange: resolveTimeRange(
      searchParams.get('timePreset'),
      searchParams.get('from'),
      searchParams.get('to'),
    ),
    teamId: searchParams.get('teamId') ?? 'all',
    memberId: searchParams.get('memberId') ?? 'all',
  }
}

interface GlobalFiltersProviderProps {
  children: ReactNode
}

export function GlobalFiltersProvider({
  children,
}: GlobalFiltersProviderProps) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filters, setFilters] = useState<GlobalFiltersState>(() =>
    getInitialFilters(searchParams),
  )

  const setTimePreset = useCallback((preset: GlobalFiltersState['timeRange']['preset']) => {
    setFilters((currentFilters) => ({
      ...currentFilters,
      timeRange:
        preset === 'custom'
          ? {
              preset: 'custom',
              from: currentFilters.timeRange.from,
              to: currentFilters.timeRange.to,
            }
          : resolveTimeRange(preset, null, null),
    }))
  }, [])

  const setCustomTimeRange = useCallback((from: string, to: string) => {
    setFilters((currentFilters) => ({
      ...currentFilters,
      timeRange: {
        preset: 'custom',
        from,
        to,
      },
    }))
  }, [])

  const setTeamId = useCallback((teamId: string) => {
    setFilters((currentFilters) => ({
      ...currentFilters,
      teamId,
      memberId: teamId === 'all' ? 'all' : currentFilters.memberId,
    }))
  }, [])

  const setMemberId = useCallback((memberId: string) => {
    setFilters((currentFilters) => ({
      ...currentFilters,
      memberId,
    }))
  }, [])

  useEffect(() => {
    const nextSearchParams = new URLSearchParams()

    nextSearchParams.set('timePreset', filters.timeRange.preset)
    nextSearchParams.set('from', filters.timeRange.from)
    nextSearchParams.set('to', filters.timeRange.to)

    if (filters.teamId !== 'all') {
      nextSearchParams.set('teamId', filters.teamId)
    }

    if (filters.memberId !== 'all') {
      nextSearchParams.set('memberId', filters.memberId)
    }

    setSearchParams(nextSearchParams, { replace: true })
  }, [filters, setSearchParams])

  return (
    <GlobalFiltersContext.Provider
      value={{
        filters,
        setTimePreset,
        setCustomTimeRange,
        setTeamId,
        setMemberId,
      }}
    >
      {children}
    </GlobalFiltersContext.Provider>
  )
}

export function useGlobalFilters() {
  const context = useContext(GlobalFiltersContext)

  if (!context) {
    throw new Error('useGlobalFilters must be used within GlobalFiltersProvider')
  }

  return context
}
