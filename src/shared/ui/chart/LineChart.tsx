import {
  CartesianGrid,
  Legend,
  Line,
  LineChart as RechartsLineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import styles from './LineChart.module.css'

export interface LineChartPoint {
  commits: number
  date: string
  label: string
  merges: number
  pullRequests: number
}

interface LineChartProps {
  data: LineChartPoint[]
}

function formatDateTick(date: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(new Date(date))
}

function getXAxisTicks(data: LineChartPoint[]) {
  const step = data.length > 18 ? 4 : data.length > 10 ? 2 : 1
  const ticks = data
    .filter((_, index) => index % step === 0)
    .map((point) => point.date)
  const lastDate = data.at(-1)?.date

  if (lastDate && !ticks.includes(lastDate)) {
    ticks.push(lastDate)
  }

  return ticks
}

export function LineChart({ data }: LineChartProps) {
  const ticks = getXAxisTicks(data)

  return (
    <div className={styles.lineChart}>
      <div className={styles.lineChart__plot} aria-label="Activity line chart">
        <ResponsiveContainer height="100%" width="100%">
          <RechartsLineChart
            data={data}
            margin={{ top: 12, right: 18, bottom: 8, left: -18 }}
          >
            <CartesianGrid stroke="rgba(73, 52, 38, 0.12)" vertical={false} />
            <XAxis
              dataKey="date"
              height={34}
              interval={0}
              minTickGap={18}
              tick={{ fill: '#8a7f72', fontSize: 11 }}
              tickFormatter={formatDateTick}
              tickLine={false}
              ticks={ticks}
            />
            <YAxis
              axisLine={false}
              tick={{ fill: '#8a7f72', fontSize: 11 }}
              tickLine={false}
              width={38}
            />
            <Tooltip
              cursor={{ stroke: 'rgba(181, 88, 57, 0.28)', strokeWidth: 1 }}
              labelFormatter={(label) => formatDateTick(String(label))}
            />
            <Legend iconType="plainline" wrapperStyle={{ fontSize: 12 }} />
            <Line
              dataKey="commits"
              dot={false}
              name="Commits"
              stroke="#b55839"
              strokeWidth={2.5}
              type="monotone"
            />
            <Line
              dataKey="pullRequests"
              dot={false}
              name="PRs"
              stroke="#2f6d55"
              strokeWidth={2}
              type="monotone"
            />
            <Line
              dataKey="merges"
              dot={false}
              name="Merges"
              stroke="#d9b567"
              strokeWidth={2}
              type="monotone"
            />
          </RechartsLineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
