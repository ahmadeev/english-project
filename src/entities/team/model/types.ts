import type { TimePreset } from '../../../shared/lib/timeRange.ts'

export type TeamAlertLevel = 'critical' | 'good' | 'watch'
export type TeamReviewHealth = 'critical' | 'steady' | 'watch'
export type TeamSortField = 'completionRate' | 'cycleTime' | 'name' | 'velocity'
export type SortOrder = 'asc' | 'desc'

export interface TeamListFilters {
  timePreset: TimePreset
  from: string
  to: string
  teamId?: string
  search?: string
  sortBy: TeamSortField
  sortOrder: SortOrder
  page: number
  pageSize: number
}

export interface TeamDetailFilters {
  timePreset: TimePreset
  from: string
  to: string
}

export interface TeamListItem {
  id: string
  name: string
  avatar: string
  leadName: string
  memberCount: number
  averageVelocity: number
  completionRate: number
  cycleTimeHours: number
  alertLevel: TeamAlertLevel
}

export interface TeamListResponse {
  items: TeamListItem[]
  page: number
  pageSize: number
  total: number
}

export interface TeamDetail {
  id: string
  name: string
  avatar: string
  leadName: string
  memberCount: number
  averageVelocity: number
  completionRate: number
  cycleTimeHours: number
  reviewHealth: TeamReviewHealth
  focusNote: string
}

export interface TeamOption {
  id: string
  name: string
  shortCode: string
}
