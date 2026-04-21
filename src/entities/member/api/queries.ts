import { useQuery } from '@tanstack/react-query'
import type { MemberListFilters, MemberOptionsFilters } from '../model/types.ts'
import { memberKeys } from './keys.ts'
import { getMemberOptions, getTeamMembers } from './service.ts'

export function useTeamMembersQuery(filters: MemberListFilters) {
  return useQuery({
    queryKey: memberKeys.list(filters),
    queryFn: ({ signal }) => getTeamMembers(filters, signal),
    enabled: filters.teamId.length > 0,
  })
}

export function useMemberOptionsQuery(filters: MemberOptionsFilters) {
  return useQuery({
    queryKey: memberKeys.options(filters),
    queryFn: ({ signal }) => getMemberOptions(filters, signal),
  })
}
