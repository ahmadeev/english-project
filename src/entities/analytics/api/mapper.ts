import type {
  ActivityPointDto,
  AnalyticsDistributionDto,
  AnalyticsHeatmapDto,
  AnalyticsSummaryDto,
  DistributionBucketDto,
  HeatmapCellDto,
} from './dto.ts'
import type {
  ActivityPoint,
  AnalyticsSummary,
  DistributionBucket,
  HeatmapCell,
} from '../model/types.ts'

export function mapAnalyticsSummaryDto(dto: AnalyticsSummaryDto): AnalyticsSummary {
  return {
    totalPullRequests: dto.total_pull_requests,
    averageReviewTimeHours: dto.average_review_time_hours,
    averagePullRequestSize: dto.average_pull_request_size,
    commitFrequencyPerDay: dto.commit_frequency_per_day,
    signalLabel: dto.signal_label,
    trendDeltaPercent: dto.trend_delta_percent,
  }
}

export function mapActivityPointDto(dto: ActivityPointDto): ActivityPoint {
  return {
    date: dto.date,
    label: dto.label,
    pullRequests: dto.pull_requests,
    merges: dto.merges,
    commits: dto.commits,
  }
}

export function mapDistributionBucketDto(
  dto: DistributionBucketDto,
): DistributionBucket {
  return {
    label: dto.label,
    rangeStart: dto.range_start,
    rangeEnd: dto.range_end,
    count: dto.count,
  }
}

export function mapHeatmapCellDto(dto: HeatmapCellDto): HeatmapCell {
  return {
    dayLabel: dto.day_label,
    slotLabel: dto.slot_label,
    count: dto.count,
    intensity: dto.intensity,
  }
}

export function mapAnalyticsDistributionDto(dto: AnalyticsDistributionDto) {
  return dto.buckets.map(mapDistributionBucketDto)
}

export function mapAnalyticsHeatmapDto(dto: AnalyticsHeatmapDto) {
  return dto.cells.map(mapHeatmapCellDto)
}
