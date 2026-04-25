import { requestJson } from '../../../shared/api/httpClient.ts'
import type { ReportListFilters } from '../model/types.ts'
import type { ReportListResponseDto } from './dto.ts'
import { mapReportListResponseDto } from './mapper.ts'

export async function getReports(
  filters: ReportListFilters,
  signal?: AbortSignal,
) {
  const response = await requestJson<ReportListResponseDto>('/api/issues/reports', {
    query: {
      timePreset: filters.timePreset,
      from: filters.from,
      to: filters.to,
      teamId: filters.teamId,
      memberId: filters.memberId,
      status: filters.statuses?.join(','),
      search: filters.search,
      sortBy: filters.sortBy,
      sortOrder: filters.sortOrder,
      page: filters.page,
      pageSize: filters.pageSize,
    },
    signal,
  })

  return mapReportListResponseDto(response)
}
