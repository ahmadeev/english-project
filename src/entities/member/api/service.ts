import { requestJson } from '../../../shared/api/httpClient.ts'
import type {
  MemberListFilters,
  MemberOptionsFilters,
} from '../model/types.ts'
import type {
  MemberListResponseDto,
  MemberOptionsResponseDto,
} from './dto.ts'
import {
  mapMemberListResponseDto,
  mapMemberOptionsResponseDto,
} from './mapper.ts'

export async function getTeamMembers(
  filters: MemberListFilters,
  signal?: AbortSignal,
) {
  const response = await requestJson<MemberListResponseDto>(
    `/api/teams/${filters.teamId}/members`,
    {
      query: {
        timePreset: filters.timePreset,
        from: filters.from,
        to: filters.to,
        memberId: filters.memberId,
        sortBy: filters.sortBy,
        sortOrder: filters.sortOrder,
      },
      signal,
    },
  )

  return mapMemberListResponseDto(response)
}

export async function getMemberOptions(
  filters: MemberOptionsFilters,
  signal?: AbortSignal,
) {
  const response = await requestJson<MemberOptionsResponseDto>(
    '/api/members/options',
    {
      query: {
        teamId: filters.teamId,
      },
      signal,
    },
  )

  return mapMemberOptionsResponseDto(response)
}
