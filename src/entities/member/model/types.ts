import type { TimePreset } from '../../../shared/lib/timeRange.ts'
import type { SortOrder } from '../../team/model/types.ts'

export type MemberIssueRisk = 'critical' | 'steady' | 'watch'
export type MemberSortField =
  | 'commitFrequency'
  | 'name'
  | 'prSize'
  | 'reviewLoad'
  | 'reviewTime'

export interface MemberListFilters {
  teamId: string
  timePreset: TimePreset
  from: string
  to: string
  memberId?: string
  sortBy: MemberSortField
  sortOrder: SortOrder
}

export interface MemberOptionsFilters {
  teamId?: string
}

export interface MemberListItem {
  id: string
  name: string
  avatar: string
  role: string
  reviewLoad: number
  averageReviewTimeHours: number
  averagePullRequestSize: number
  commitFrequencyPerDay: number
  issueRisk: MemberIssueRisk
  streakLabel: string
}

export interface MemberListResponse {
  items: MemberListItem[]
}

export interface MemberOption {
  id: string
  teamId: string
  name: string
  role: string
}
