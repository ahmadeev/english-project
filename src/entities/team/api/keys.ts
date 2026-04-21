import type { TeamDetailFilters, TeamListFilters } from '../model/types.ts'

export const teamKeys = {
  all: ['team'] as const,
  list: (filters: TeamListFilters) => [...teamKeys.all, 'list', filters] as const,
  detail: (teamId: string, filters: TeamDetailFilters) =>
    [...teamKeys.all, 'detail', teamId, filters] as const,
  options: () => [...teamKeys.all, 'options'] as const,
}
