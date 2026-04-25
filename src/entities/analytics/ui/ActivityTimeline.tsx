import type { ActivityPoint } from '../model/types.ts'
import { ChartFrame } from '../../../shared/ui/chart/ChartFrame.tsx'
import { LineChart } from '../../../shared/ui/chart/LineChart.tsx'
import { formatShortDate } from '../../../shared/lib/timeRange.ts'
import './ActivityTimeline.css'

interface ActivityTimelineProps {
  points: ActivityPoint[]
}

export function ActivityTimeline({ points }: ActivityTimelineProps) {
  const totalPullRequests = points.reduce(
    (sum, point) => sum + point.pullRequests,
    0,
  )
  const totalMerges = points.reduce((sum, point) => sum + point.merges, 0)
  const averagePullRequests = totalPullRequests / Math.max(points.length, 1)
  const peakPoint = points.reduce<ActivityPoint | undefined>((currentPeak, point) => {
    if (!currentPeak) {
      return point
    }

    const currentTotal =
      currentPeak.pullRequests + currentPeak.merges + currentPeak.commits
    const nextTotal = point.pullRequests + point.merges + point.commits

    return nextTotal > currentTotal ? point : currentPeak
  }, undefined)
  const periodSummary = [
    {
      label: 'Total PRs',
      value: totalPullRequests.toString(),
    },
    {
      label: 'Total merges',
      value: totalMerges.toString(),
    },
    {
      label: 'Avg PRs / day',
      value: averagePullRequests.toFixed(1),
    },
    {
      label: 'Peak activity day',
      value: peakPoint
        ? `${peakPoint.label}, ${formatShortDate(peakPoint.date)}`
        : 'No activity',
    },
  ]

  return (
    <ChartFrame
      description="Commit volume anchors the line while period totals summarize the selected window."
      title="Activity over time"
    >
      <LineChart
        data={points.map((point) => ({
          commits: point.commits,
          date: point.date,
          label: point.label,
          merges: point.merges,
          pullRequests: point.pullRequests,
        }))}
      />
      <div className="activity-timeline__summary" aria-label="Activity period summary">
        {periodSummary.map((summaryItem) => (
          <div key={summaryItem.label} className="activity-timeline__summary-item">
            <span>{summaryItem.label}</span>
            <strong>{summaryItem.value}</strong>
          </div>
        ))}
      </div>
    </ChartFrame>
  )
}
