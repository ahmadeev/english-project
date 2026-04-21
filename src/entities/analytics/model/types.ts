import type { TimePreset } from '../../../shared/lib/timeRange.ts'

export interface AnalyticsFilters {
  timePreset: TimePreset
  from: string
  to: string
  teamId?: string
  memberId?: string
}

export interface AnalyticsSummary {
  totalPullRequests: number
  averageReviewTimeHours: number
  averagePullRequestSize: number
  commitFrequencyPerDay: number
  signalLabel: string
  trendDeltaPercent: number
}

export interface ActivityPoint {
  date: string
  label: string
  pullRequests: number
  merges: number
  commits: number
}

export interface DistributionBucket {
  label: string
  rangeStart: number
  rangeEnd: number
  count: number
}

export interface HeatmapCell {
  dayLabel: string
  slotLabel: string
  count: number
  intensity: number
}
