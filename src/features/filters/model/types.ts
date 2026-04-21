import type { TimeRange } from '../../../shared/lib/timeRange.ts'

export interface GlobalFiltersState {
  timeRange: TimeRange
  teamId: string
  memberId: string
}

export interface GlobalFiltersContextValue {
  filters: GlobalFiltersState
  setTimePreset: (preset: TimeRange['preset']) => void
  setCustomTimeRange: (from: string, to: string) => void
  setTeamId: (teamId: string) => void
  setMemberId: (memberId: string) => void
}
