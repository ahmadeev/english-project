import type {
  CsvExportResultDto,
  ExportHistoryDto,
  JsonExportJobDto,
} from './dto.ts'
import type {
  CsvExportResult,
  ExportHistoryResponse,
  JsonExportJob,
} from '../model/types.ts'

export function mapJsonExportJobDto(dto: JsonExportJobDto): JsonExportJob {
  return {
    exportId: dto.export_id,
    status: dto.status,
    downloadUrl: dto.download_url,
    createdAt: dto.created_at,
    scopeLabel: dto.scope_label,
  }
}

export function mapExportHistoryDto(dto: ExportHistoryDto): ExportHistoryResponse {
  return {
    items: dto.items.map(mapJsonExportJobDto),
  }
}

export function mapCsvExportResultDto(dto: CsvExportResultDto): CsvExportResult {
  return {
    downloadUrl: dto.download_url,
    fileName: dto.file_name,
    generatedAt: dto.generated_at,
  }
}
