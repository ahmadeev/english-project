import styles from './LineChart.module.css'

export interface LineChartPoint {
  label: string
  value: number
}

interface LineChartProps {
  data: LineChartPoint[]
}

export function LineChart({ data }: LineChartProps) {
  const highestValue = Math.max(...data.map((item) => item.value), 1)
  const width = 100
  const height = 48
  const step = data.length > 1 ? width / (data.length - 1) : width
  const points = data.map((item, index) => {
    const x = step * index
    const y = height - (item.value / highestValue) * height

    return `${x},${y}`
  })

  return (
    <div className={styles.lineChart}>
      <svg
        aria-label="Line chart"
        className={styles.lineChart__canvas}
        preserveAspectRatio="none"
        viewBox={`0 0 ${width} ${height}`}
      >
        <polyline
          className={styles.lineChart__line}
          points={points.join(' ')}
        />
        {data.map((item, index) => {
          const x = step * index
          const y = height - (item.value / highestValue) * height

          return (
            <g key={item.label}>
              <title>{`${item.label}: ${item.value}`}</title>
              <circle className={styles.lineChart__dot} cx={x} cy={y} r="1.8" />
            </g>
          )
        })}
      </svg>
      <div className={styles.lineChart__labels}>
        {data.map((item) => (
          <span key={item.label}>{item.label}</span>
        ))}
      </div>
    </div>
  )
}
