export function formatMetricValue(value: number, digits = 1) {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(value)
}

export function formatPercentage(value: number) {
  return `${Math.round(value * 100)}%`
}
