import type { ActivityPoint } from '../model/types.ts'
import { ChartFrame } from '../../../shared/ui/chart/ChartFrame.tsx'
import { LineChart } from '../../../shared/ui/chart/LineChart.tsx'
import './ActivityTimeline.css'

interface ActivityTimelineProps {
  points: ActivityPoint[]
}

export function ActivityTimeline({ points }: ActivityTimelineProps) {
  return (
    <ChartFrame
      description="Commit volume anchors the line while PR and merge counts stay visible in the ledger below."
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
      <div className="activity-timeline__ledger">
        {points.map((point) => (
          <div key={point.date} className="activity-timeline__ledger-item">
            <span>{point.label}</span>
            <strong>{point.pullRequests} PR</strong>
            <span>{point.merges} merges</span>
          </div>
        ))}
      </div>
    </ChartFrame>
  )
}
