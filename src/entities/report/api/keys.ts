import type { ReportListFilters } from '../model/types.ts'

export const reportKeys = {
  all: ['report'] as const,
  list: (filters: ReportListFilters) =>
    [...reportKeys.all, 'list', filters] as const,
}
