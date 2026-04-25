import {
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import styles from './BarChart.module.css'

export interface BarChartItem {
  label: string
  value: number
}

interface BarChartProps {
  data: BarChartItem[]
}

export function BarChart({ data }: BarChartProps) {
  return (
    <div className={styles.barChart} aria-label="PR size distribution bar chart">
      <ResponsiveContainer height="100%" width="100%">
        <RechartsBarChart
          data={data}
          margin={{ top: 10, right: 8, bottom: 0, left: -22 }}
        >
          <CartesianGrid stroke="rgba(73, 52, 38, 0.12)" vertical={false} />
          <XAxis
            dataKey="label"
            height={34}
            interval={0}
            minTickGap={8}
            tick={{ fill: '#8a7f72', fontSize: 11 }}
            tickLine={false}
          />
          <YAxis
            axisLine={false}
            tick={{ fill: '#8a7f72', fontSize: 11 }}
            tickLine={false}
            width={36}
          />
          <Tooltip cursor={{ fill: 'rgba(181, 88, 57, 0.08)' }} />
          <Bar
            dataKey="value"
            fill="#b55839"
            name="Pull requests"
            radius={[8, 8, 2, 2]}
          />
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  )
}
