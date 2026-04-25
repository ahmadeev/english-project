import { useMutation, useQueryClient } from '@tanstack/react-query'
import { reportKeys } from '../../../entities/report/api/keys.ts'
import { createIssueReport } from './service.ts'

export function useReportIssueMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createIssueReport,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['member'] }),
        queryClient.invalidateQueries({ queryKey: reportKeys.all }),
        queryClient.invalidateQueries({ queryKey: ['team'] }),
      ])
    },
  })
}
