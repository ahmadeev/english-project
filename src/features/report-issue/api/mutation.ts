import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createIssueReport } from './service.ts'

export function useReportIssueMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createIssueReport,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['member'] }),
        queryClient.invalidateQueries({ queryKey: ['team'] }),
      ])
    },
  })
}
