import type { DistributionBucket } from '../model/types.ts'
import { BarChart } from '../../../shared/ui/chart/BarChart.tsx'
import { ChartFrame } from '../../../shared/ui/chart/ChartFrame.tsx'
import './PrSizeDistribution.css'

interface PrSizeDistributionProps {
  buckets: DistributionBucket[]
}

export function PrSizeDistribution({ buckets }: PrSizeDistributionProps) {
  return (
    <ChartFrame
      className="pr-size-distribution"
      description="A quick view of how often pull requests land in each size band."
      title="PR size distribution"
    >
      <BarChart
        data={buckets.map((bucket) => ({
          label: bucket.label,
          value: bucket.count,
        }))}
      />
    </ChartFrame>
  )
}
