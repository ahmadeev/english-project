import type { TimeRange } from '../../../shared/lib/timeRange.ts'

export interface CreateJsonExportInput {
  teamIds: string[]
  timeRange: TimeRange
}

export interface JsonExportJob {
  exportId: string
  status: 'processing' | 'ready'
  downloadUrl: string
  createdAt: string
  scopeLabel: string
}

export interface ExportHistoryResponse {
  items: JsonExportJob[]
}

export interface CsvExportResult {
  downloadUrl: string
  fileName: string
  generatedAt: string
}
