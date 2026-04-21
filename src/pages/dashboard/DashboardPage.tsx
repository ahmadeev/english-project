import { useAnalyticsActivityQuery, useAnalyticsDistributionQuery, useAnalyticsHeatmapQuery, useAnalyticsSummaryQuery } from '../../entities/analytics/api/queries.ts'
import { ActivityTimeline } from '../../entities/analytics/ui/ActivityTimeline.tsx'
import { AnalyticsKpiGrid } from '../../entities/analytics/ui/AnalyticsKpiGrid.tsx'
import { CommitHeatmap } from '../../entities/analytics/ui/CommitHeatmap.tsx'
import { PrSizeDistribution } from '../../entities/analytics/ui/PrSizeDistribution.tsx'
import { useViewerContextQuery } from '../../entities/viewer/api/queries.ts'
import { ExportPanel } from '../../features/export-data/ui/ExportPanel.tsx'
import { useGlobalFilters } from '../../features/filters/model/GlobalFiltersContext.tsx'
import { usePerformanceMode } from '../../features/performance-mode/model/PerformanceModeContext.tsx'
import { ApiError } from '../../shared/api/ApiError.ts'
import { PageState } from '../../shared/ui/PageState/PageState.tsx'
import './DashboardPage.css'

export function DashboardPage() {
  const { filters } = useGlobalFilters()
  const { isPerformanceMode } = usePerformanceMode()
  const viewerContextQuery = useViewerContextQuery()
  const analyticsFilters = {
    timePreset: filters.timeRange.preset,
    from: filters.timeRange.from,
    to: filters.timeRange.to,
    teamId: filters.teamId === 'all' ? undefined : filters.teamId,
    memberId: filters.memberId === 'all' ? undefined : filters.memberId,
  }

  const summaryQuery = useAnalyticsSummaryQuery(analyticsFilters)
  const activityQuery = useAnalyticsActivityQuery(analyticsFilters)
  const distributionQuery = useAnalyticsDistributionQuery(analyticsFilters)
  const heatmapQuery = useAnalyticsHeatmapQuery(analyticsFilters)
  const pageError =
    summaryQuery.error ??
    activityQuery.error ??
    distributionQuery.error ??
    heatmapQuery.error

  if (
    summaryQuery.isPending ||
    activityQuery.isPending ||
    distributionQuery.isPending ||
    heatmapQuery.isPending
  ) {
    return (
      <PageState
        description="Loading weekly analytics, chart series and scope-aware summaries."
        title="Preparing dashboard"
      />
    )
  }

  if (pageError instanceof ApiError) {
    return (
      <PageState
        description={pageError.message}
        title={
          pageError.code === 'FORBIDDEN_SCOPE'
            ? 'Restricted scope'
            : 'Dashboard failed to load'
        }
        tone={pageError.code === 'FORBIDDEN_SCOPE' ? 'restricted' : 'error'}
      />
    )
  }

  if (
    !summaryQuery.data ||
    !activityQuery.data ||
    !distributionQuery.data ||
    !heatmapQuery.data
  ) {
    return (
      <PageState
        description="No analytics snapshot is available for the current filters."
        title="No dashboard data"
      />
    )
  }

  const heatmapCells = isPerformanceMode
    ? heatmapQuery.data.slice(0, 21)
    : heatmapQuery.data
  const exportDisabled =
    viewerContextQuery.data?.restrictedActions.includes('export_json') ?? false

  return (
    <div className="dashboard-page">
      <div className="dashboard-page__main">
        <AnalyticsKpiGrid summary={summaryQuery.data} />
        <ActivityTimeline points={activityQuery.data} />

        <div className="dashboard-page__secondary">
          <PrSizeDistribution buckets={distributionQuery.data} />
          <CommitHeatmap cells={heatmapCells} />
        </div>
      </div>

      <aside className="dashboard-page__side">
        <ExportPanel
          disabled={exportDisabled}
          suggestedTeamId={filters.teamId}
          timeRange={filters.timeRange}
        />
      </aside>
    </div>
  )
}
