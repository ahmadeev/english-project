import type { TimePreset } from '../../../shared/lib/timeRange.ts'

export type ReportCategory =
  | 'collaboration_risk'
  | 'low_commit_activity'
  | 'oversized_pr'
  | 'review_delay'

export type ReportStatus = 'delivered' | 'ignored' | 'viewed'
export type ReportSortField = 'sentAt'
export type ReportStatusFilter = 'all' | ReportStatus
export type SortOrder = 'asc' | 'desc'

export interface ReportMember {
  id: string
  name: string
  role: string
}

export interface ReportTeam {
  id: string
  name: string
  avatar: string
}

export interface ReportListFilters {
  timePreset: TimePreset
  from: string
  to: string
  teamId?: string
  status?: ReportStatus
  search?: string
  sortBy: ReportSortField
  sortOrder: SortOrder
  page: number
  pageSize: number
}

export interface ReportListItem {
  id: string
  member: ReportMember
  team: ReportTeam
  category: ReportCategory
  description: string
  anonymous: boolean
  status: ReportStatus
  sentAt: string
  viewedAt?: string
}

export interface ReportListResponse {
  items: ReportListItem[]
  page: number
  pageSize: number
  total: number
}
