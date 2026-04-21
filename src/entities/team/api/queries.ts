import { useQuery } from '@tanstack/react-query'
import type { TeamDetailFilters, TeamListFilters } from '../model/types.ts'
import { teamKeys } from './keys.ts'
import { getTeamDetail, getTeamOptions, getTeams } from './service.ts'

export function useTeamsQuery(filters: TeamListFilters) {
  return useQuery({
    queryKey: teamKeys.list(filters),
    queryFn: ({ signal }) => getTeams(filters, signal),
  })
}

export function useTeamDetailQuery(teamId: string, filters: TeamDetailFilters) {
  return useQuery({
    queryKey: teamKeys.detail(teamId, filters),
    queryFn: ({ signal }) => getTeamDetail(teamId, filters, signal),
    enabled: teamId.length > 0,
  })
}

export function useTeamOptionsQuery() {
  return useQuery({
    queryKey: teamKeys.options(),
    queryFn: ({ signal }) => getTeamOptions(signal),
  })
}
