import {
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts'
import styles from './HeatmapChart.module.css'

export interface HeatmapCellItem {
  dayLabel: string
  slotLabel: string
  count: number
  intensity: number
}

interface HeatmapChartProps {
  cells: HeatmapCellItem[]
}

interface HeatmapChartPoint extends HeatmapCellItem {
  id: string
  x: string
  y: string
  z: number
}

interface HeatmapTooltipProps {
  active?: boolean
  payload?: Array<{
    payload?: HeatmapChartPoint
  }>
}

function HeatmapTooltip({ active, payload }: HeatmapTooltipProps) {
  const cell = payload?.[0]?.payload

  if (!active || !cell) {
    return null
  }

  return (
    <div className={styles.heatmap__tooltip}>
      <span className={styles.heatmap__tooltipLabel}>
        {cell.dayLabel} at {cell.slotLabel}
      </span>
      <strong>{cell.count} commits</strong>
    </div>
  )
}

export function HeatmapChart({ cells }: HeatmapChartProps) {
  const chartData: HeatmapChartPoint[] = cells.map((cell, index) => ({
    ...cell,
    id: `${cell.dayLabel}-${cell.slotLabel}-${index}`,
    x: cell.slotLabel,
    y: cell.dayLabel,
    z: Math.max(80, cell.count * 90),
  }))

  return (
    <div className={styles.heatmap} aria-label="Commit activity heatmap chart">
      <ResponsiveContainer height="100%" width="100%">
        <ScatterChart margin={{ top: 10, right: 10, bottom: 0, left: -24 }}>
          <CartesianGrid stroke="rgba(73, 52, 38, 0.12)" />
          <XAxis
            allowDuplicatedCategory={false}
            dataKey="x"
            name="Time"
            tick={{ fill: '#8a7f72', fontSize: 11 }}
            tickLine={false}
            type="category"
          />
          <YAxis
            allowDuplicatedCategory={false}
            dataKey="y"
            name="Day"
            tick={{ fill: '#8a7f72', fontSize: 11 }}
            tickLine={false}
            type="category"
            width={42}
          />
          <ZAxis dataKey="z" range={[72, 180]} />
          <Tooltip
            content={<HeatmapTooltip />}
            cursor={{ stroke: 'rgba(181, 88, 57, 0.22)', strokeWidth: 1 }}
          />
          <Scatter data={chartData} name="Commits" shape="square">
            {chartData.map((cell) => (
              <Cell
                fill="#b55839"
                fillOpacity={0.24 + cell.intensity * 0.76}
                key={cell.id}
              />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  )
}
