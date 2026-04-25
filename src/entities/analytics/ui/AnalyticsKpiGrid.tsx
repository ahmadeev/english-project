import type { AnalyticsSummary } from '../model/types.ts'
import { formatMetricValue } from '../lib/formatters.ts'
import './AnalyticsKpiGrid.css'

interface AnalyticsKpiGridProps {
  summary: AnalyticsSummary
}

export function AnalyticsKpiGrid({ summary }: AnalyticsKpiGridProps) {
  const items = [
    {
      label: 'Total PRs',
      value: summary.totalPullRequests.toString(),
      unit: 'PRs',
    },
    {
      label: 'Avg review time',
      value: formatMetricValue(summary.averageReviewTimeHours),
      unit: 'hrs',
    },
    {
      label: 'Avg PR size',
      value: Math.round(summary.averagePullRequestSize).toString(),
      unit: 'lines',
    },
    {
      label: 'Commit frequency',
      value: formatMetricValue(summary.commitFrequencyPerDay),
      unit: '/ day',
    },
  ]

  return (
    <section className="analytics-kpi-grid">
      {items.map((item, index) => (
        <article
          key={item.label}
          className={
            index === 0
              ? 'analytics-kpi-grid__card analytics-kpi-grid__card_emphasis'
              : 'analytics-kpi-grid__card'
          }
        >
          <p className="analytics-kpi-grid__label">{item.label}</p>
          <p className="analytics-kpi-grid__metric" aria-label={`${item.value} ${item.unit}`}>
            <strong className="analytics-kpi-grid__value">{item.value}</strong>
            <span className="analytics-kpi-grid__unit">{item.unit}</span>
          </p>
          {index === 0 ? (
            <p className="analytics-kpi-grid__signal">{summary.signalLabel}</p>
          ) : null}
          {index === 0 ? (
            <p className="analytics-kpi-grid__trend">
              {summary.trendDeltaPercent > 0 ? '+' : ''}
              {summary.trendDeltaPercent}% vs previous window
            </p>
          ) : null}
        </article>
      ))}
    </section>
  )
}
