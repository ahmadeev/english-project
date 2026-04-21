export type TimePreset = 'last7Days' | 'last30Days' | 'custom'

export interface TimeRange {
  preset: TimePreset
  from: string
  to: string
}

function pad(value: number) {
  return value.toString().padStart(2, '0')
}

export function toIsoDate(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function shiftDays(date: Date, days: number) {
  const nextDate = new Date(date)

  nextDate.setDate(nextDate.getDate() + days)

  return nextDate
}

export function createPresetRange(preset: Exclude<TimePreset, 'custom'>): TimeRange {
  const today = new Date()
  const offset = preset === 'last7Days' ? 6 : 29

  return {
    preset,
    from: toIsoDate(shiftDays(today, -offset)),
    to: toIsoDate(today),
  }
}

export function resolveTimeRange(
  preset: TimePreset | null,
  from: string | null,
  to: string | null,
) {
  if (preset === 'custom' && from && to) {
    return {
      preset,
      from,
      to,
    }
  }

  if (preset === 'last30Days') {
    return createPresetRange('last30Days')
  }

  return createPresetRange('last7Days')
}

export function formatShortDate(value: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(new Date(value))
}
