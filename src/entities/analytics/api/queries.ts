import { useQuery } from '@tanstack/react-query'
import type { AnalyticsFilters } from '../model/types.ts'
import { analyticsKeys } from './keys.ts'
import {
  getAnalyticsActivity,
  getAnalyticsDistribution,
  getAnalyticsHeatmap,
  getAnalyticsSummary,
} from './service.ts'

export function useAnalyticsSummaryQuery(filters: AnalyticsFilters) {
  return useQuery({
    queryKey: analyticsKeys.summary(filters),
    queryFn: ({ signal }) => getAnalyticsSummary(filters, signal),
  })
}

export function useAnalyticsActivityQuery(filters: AnalyticsFilters) {
  return useQuery({
    queryKey: analyticsKeys.activity(filters),
    queryFn: ({ signal }) => getAnalyticsActivity(filters, signal),
  })
}

export function useAnalyticsDistributionQuery(filters: AnalyticsFilters) {
  return useQuery({
    queryKey: analyticsKeys.distribution(filters),
    queryFn: ({ signal }) => getAnalyticsDistribution(filters, signal),
  })
}

export function useAnalyticsHeatmapQuery(filters: AnalyticsFilters) {
  return useQuery({
    queryKey: analyticsKeys.heatmap(filters),
    queryFn: ({ signal }) => getAnalyticsHeatmap(filters, signal),
  })
}
