import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { TeamListFilters } from '../../../entities/team/model/types.ts'
import { exportKeys } from './keys.ts'
import { createJsonExport, exportTeamsCsv, getExportHistory } from './service.ts'

export function useExportHistoryQuery(days: number) {
  return useQuery({
    queryKey: exportKeys.history(days),
    queryFn: ({ signal }) => getExportHistory(days, signal),
  })
}

export function useCreateJsonExportMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createJsonExport,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: exportKeys.all })
    },
  })
}

export function useExportTeamsCsvMutation(filters: TeamListFilters) {
  return useMutation({
    mutationFn: () => exportTeamsCsv(filters),
  })
}
