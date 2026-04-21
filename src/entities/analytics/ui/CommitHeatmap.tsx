import type { HeatmapCell } from '../model/types.ts'
import { ChartFrame } from '../../../shared/ui/chart/ChartFrame.tsx'
import { HeatmapChart } from '../../../shared/ui/chart/HeatmapChart.tsx'

interface CommitHeatmapProps {
  cells: HeatmapCell[]
}

export function CommitHeatmap({ cells }: CommitHeatmapProps) {
  return (
    <ChartFrame
      description="Dense cells highlight when commit load clusters during the week."
      title="Commit activity heatmap"
    >
      <HeatmapChart cells={cells} />
    </ChartFrame>
  )
}
