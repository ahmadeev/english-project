import type { AnalyticsFilters } from '../model/types.ts'

export const analyticsKeys = {
  all: ['analytics'] as const,
  summary: (filters: AnalyticsFilters) =>
    [...analyticsKeys.all, 'summary', filters] as const,
  activity: (filters: AnalyticsFilters) =>
    [...analyticsKeys.all, 'activity', filters] as const,
  distribution: (filters: AnalyticsFilters) =>
    [...analyticsKeys.all, 'distribution', filters] as const,
  heatmap: (filters: AnalyticsFilters) =>
    [...analyticsKeys.all, 'heatmap', filters] as const,
}
