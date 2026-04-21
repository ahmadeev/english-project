import { useId } from 'react'
import styles from './LineChart.module.css'

export interface LineChartPoint {
  label: string
  value: number
}

interface LineChartProps {
  data: LineChartPoint[]
}

export function LineChart({ data }: LineChartProps) {
  const clipPathId = useId().replaceAll(':', '')
  const highestValue = Math.max(...data.map((item) => item.value), 1)
  const width = 100
  const height = 52
  const paddingX = 4
  const paddingY = 4
  const innerWidth = width - paddingX * 2
  const innerHeight = height - paddingY * 2
  const step = data.length > 1 ? innerWidth / (data.length - 1) : 0
  const points = data.map((item, index) => {
    const x = paddingX + step * index
    const y =
      height - paddingY - (item.value / highestValue) * innerHeight

    return `${x},${y}`
  })

  return (
    <div className={styles.lineChart}>
      <div className={styles.lineChart__plot}>
        <svg
          aria-label="Line chart"
          className={styles.lineChart__canvas}
          preserveAspectRatio="none"
          viewBox={`0 0 ${width} ${height}`}
        >
          <defs>
            <clipPath id={clipPathId}>
              <rect height={height} rx="4" ry="4" width={width} x="0" y="0" />
            </clipPath>
          </defs>
          <g clipPath={`url(#${clipPathId})`}>
            <polyline
              className={styles.lineChart__line}
              points={points.join(' ')}
            />
            {data.map((item, index) => {
              const x = paddingX + step * index
              const y =
                height - paddingY - (item.value / highestValue) * innerHeight

              return (
                <g key={item.label}>
                  <title>{`${item.label}: ${item.value}`}</title>
                  <circle className={styles.lineChart__dot} cx={x} cy={y} r="1.8" />
                </g>
              )
            })}
          </g>
        </svg>
      </div>
      <div className={styles.lineChart__labels}>
        {data.map((item) => (
          <span key={item.label}>{item.label}</span>
        ))}
      </div>
    </div>
  )
}
