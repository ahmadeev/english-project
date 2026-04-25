import type { ReportCategory, ReportStatus } from '../model/types.ts'

export const REPORT_CATEGORY_LABELS: Record<ReportCategory, string> = {
  collaboration_risk: 'Collaboration risk',
  low_commit_activity: 'Low commit activity',
  oversized_pr: 'Oversized PR',
  review_delay: 'Review delay',
}

export const REPORT_STATUS_LABELS: Record<ReportStatus, string> = {
  delivered: 'Delivered',
  ignored: 'Ignored',
  viewed: 'Viewed',
}

export function formatReportDate(value: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}
