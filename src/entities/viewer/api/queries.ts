import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { ViewerRole } from '../model/types.ts'
import { viewerKeys } from './keys.ts'
import { getViewerContext, updateViewerContext } from './service.ts'

export function useViewerContextQuery() {
  return useQuery({
    queryKey: viewerKeys.context(),
    queryFn: ({ signal }) => getViewerContext(signal),
  })
}

export function useUpdateViewerContextMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (role: ViewerRole) => updateViewerContext(role),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: viewerKeys.all }),
        queryClient.invalidateQueries({ queryKey: ['analytics'] }),
        queryClient.invalidateQueries({ queryKey: ['team'] }),
        queryClient.invalidateQueries({ queryKey: ['member'] }),
        queryClient.invalidateQueries({ queryKey: ['exports'] }),
      ])
    },
  })
}
