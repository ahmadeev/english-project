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

export function HeatmapChart({ cells }: HeatmapChartProps) {
  return (
    <div className={styles.heatmap}>
      {cells.map((cell, index) => (
        <div
          key={`${cell.dayLabel}-${cell.slotLabel}-${index}`}
          className={styles.heatmap__cell}
          style={{
            opacity: 0.24 + cell.intensity * 0.76,
          }}
          title={`${cell.dayLabel} ${cell.slotLabel}: ${cell.count} commits`}
        >
          <span className={styles.heatmap__cellLabel}>{cell.dayLabel}</span>
          <strong className={styles.heatmap__count}>{cell.count}</strong>
          <span className={styles.heatmap__cellLabel}>{cell.slotLabel}</span>
        </div>
      ))}
    </div>
  )
}
