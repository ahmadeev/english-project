import styles from './BarChart.module.css'

export interface BarChartItem {
  label: string
  value: number
}

interface BarChartProps {
  data: BarChartItem[]
}

export function BarChart({ data }: BarChartProps) {
  const highestValue = Math.max(...data.map((item) => item.value), 1)

  return (
    <div className={styles.barChart}>
      {data.map((item) => (
        <div key={item.label} className={styles.barChart__item}>
          <div className={styles.barChart__meta}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </div>
          <div className={styles.barChart__rail}>
            <div
              className={styles.barChart__fill}
              style={{
                width: `${Math.max(8, (item.value / highestValue) * 100)}%`,
              }}
              title={`${item.label}: ${item.value}`}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
