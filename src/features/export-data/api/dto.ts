import type { TimeRange } from '../../../shared/lib/timeRange.ts'

export interface CreateJsonExportDto {
  teamIds: string[]
  timeRange: TimeRange
}

export interface JsonExportJobDto {
  export_id: string
  status: 'processing' | 'ready'
  download_url: string
  created_at: string
  scope_label: string
}

export interface ExportHistoryDto {
  items: JsonExportJobDto[]
}

export interface CsvExportResultDto {
  download_url: string
  file_name: string
  generated_at: string
}
