import { requestJson } from '../../../shared/api/httpClient.ts'
import type {
  TeamDetailFilters,
  TeamListFilters,
} from '../model/types.ts'
import type {
  TeamDetailDto,
  TeamListResponseDto,
  TeamOptionsResponseDto,
} from './dto.ts'
import {
  mapTeamDetailDto,
  mapTeamListResponseDto,
  mapTeamOptionsResponseDto,
} from './mapper.ts'

export async function getTeams(filters: TeamListFilters, signal?: AbortSignal) {
  const response = await requestJson<TeamListResponseDto>('/api/teams', {
    query: {
      timePreset: filters.timePreset,
      from: filters.from,
      to: filters.to,
      teamId: filters.teamId,
      search: filters.search,
      sortBy: filters.sortBy,
      sortOrder: filters.sortOrder,
      page: filters.page,
      pageSize: filters.pageSize,
    },
    signal,
  })

  return mapTeamListResponseDto(response)
}

export async function getTeamDetail(
  teamId: string,
  filters: TeamDetailFilters,
  signal?: AbortSignal,
) {
  const response = await requestJson<TeamDetailDto>(`/api/teams/${teamId}`, {
    query: {
      timePreset: filters.timePreset,
      from: filters.from,
      to: filters.to,
    },
    signal,
  })

  return mapTeamDetailDto(response)
}

export async function getTeamOptions(signal?: AbortSignal) {
  const response = await requestJson<TeamOptionsResponseDto>('/api/teams/options', {
    signal,
  })

  return mapTeamOptionsResponseDto(response)
}
