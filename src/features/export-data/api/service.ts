import { requestJson } from '../../../shared/api/httpClient.ts'
import type { TeamListFilters } from '../../../entities/team/model/types.ts'
import type { CreateJsonExportInput } from '../model/types.ts'
import type {
  CsvExportResultDto,
  ExportHistoryDto,
  JsonExportJobDto,
} from './dto.ts'
import {
  mapCsvExportResultDto,
  mapExportHistoryDto,
  mapJsonExportJobDto,
} from './mapper.ts'

export async function createJsonExport(input: CreateJsonExportInput) {
  const response = await requestJson<JsonExportJobDto, CreateJsonExportInput>(
    '/api/exports/json',
    {
      method: 'POST',
      body: input,
    },
  )

  return mapJsonExportJobDto(response)
}

export async function getExportHistory(days: number, signal?: AbortSignal) {
  const response = await requestJson<ExportHistoryDto>('/api/exports/history', {
    query: {
      days,
    },
    signal,
  })

  return mapExportHistoryDto(response)
}

export async function exportTeamsCsv(filters: TeamListFilters) {
  const response = await requestJson<CsvExportResultDto>(
    '/api/teams/export.csv',
    {
      query: {
        timePreset: filters.timePreset,
        from: filters.from,
        to: filters.to,
        search: filters.search,
        sortBy: filters.sortBy,
        sortOrder: filters.sortOrder,
      },
    },
  )

  return mapCsvExportResultDto(response)
}
