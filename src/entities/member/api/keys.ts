import type { MemberListFilters, MemberOptionsFilters } from '../model/types.ts'

export const memberKeys = {
  all: ['member'] as const,
  list: (filters: MemberListFilters) =>
    [...memberKeys.all, 'list', filters] as const,
  options: (filters: MemberOptionsFilters) =>
    [...memberKeys.all, 'options', filters] as const,
}
