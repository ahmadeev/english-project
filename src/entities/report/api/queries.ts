import { useQuery } from '@tanstack/react-query'
import type { ReportListFilters } from '../model/types.ts'
import { reportKeys } from './keys.ts'
import { getReports } from './service.ts'

export function useReportsQuery(filters: ReportListFilters) {
  return useQuery({
    queryKey: reportKeys.list(filters),
    queryFn: ({ signal }) => getReports(filters, signal),
  })
}
