import { requestJson } from '../../../shared/api/httpClient.ts'
import type {
  AnalyticsActivityDto,
  AnalyticsDistributionDto,
  AnalyticsHeatmapDto,
  AnalyticsSummaryDto,
} from './dto.ts'
import {
  mapActivityPointDto,
  mapAnalyticsDistributionDto,
  mapAnalyticsHeatmapDto,
  mapAnalyticsSummaryDto,
} from './mapper.ts'
import type { AnalyticsFilters } from '../model/types.ts'

function createAnalyticsQuery(filters: AnalyticsFilters) {
  return {
    timePreset: filters.timePreset,
    from: filters.from,
    to: filters.to,
    teamId: filters.teamId,
    memberId: filters.memberId,
  }
}

export async function getAnalyticsSummary(
  filters: AnalyticsFilters,
  signal?: AbortSignal,
) {
  const response = await requestJson<AnalyticsSummaryDto>('/api/dashboard/summary', {
    query: createAnalyticsQuery(filters),
    signal,
  })

  return mapAnalyticsSummaryDto(response)
}

export async function getAnalyticsActivity(
  filters: AnalyticsFilters,
  signal?: AbortSignal,
) {
  const response = await requestJson<AnalyticsActivityDto>('/api/dashboard/activity', {
    query: createAnalyticsQuery(filters),
    signal,
  })

  return response.points.map(mapActivityPointDto)
}

export async function getAnalyticsDistribution(
  filters: AnalyticsFilters,
  signal?: AbortSignal,
) {
  const response = await requestJson<AnalyticsDistributionDto>(
    '/api/dashboard/pr-size-distribution',
    {
      query: createAnalyticsQuery(filters),
      signal,
    },
  )

  return mapAnalyticsDistributionDto(response)
}

export async function getAnalyticsHeatmap(
  filters: AnalyticsFilters,
  signal?: AbortSignal,
) {
  const response = await requestJson<AnalyticsHeatmapDto>(
    '/api/dashboard/commit-heatmap',
    {
      query: createAnalyticsQuery(filters),
      signal,
    },
  )

  return mapAnalyticsHeatmapDto(response)
}
