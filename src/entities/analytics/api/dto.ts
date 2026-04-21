export interface AnalyticsSummaryDto {
  total_pull_requests: number
  average_review_time_hours: number
  average_pull_request_size: number
  commit_frequency_per_day: number
  signal_label: string
  trend_delta_percent: number
}

export interface ActivityPointDto {
  date: string
  label: string
  pull_requests: number
  merges: number
  commits: number
}

export interface AnalyticsActivityDto {
  points: ActivityPointDto[]
}

export interface DistributionBucketDto {
  label: string
  range_start: number
  range_end: number
  count: number
}

export interface AnalyticsDistributionDto {
  buckets: DistributionBucketDto[]
}

export interface HeatmapCellDto {
  day_label: string
  slot_label: string
  count: number
  intensity: number
}

export interface AnalyticsHeatmapDto {
  cells: HeatmapCellDto[]
}
