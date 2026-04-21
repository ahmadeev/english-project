import { requestJson } from '../../../shared/api/httpClient.ts'
import type { ViewerContextDto } from './dto.ts'
import { mapViewerContextDto, mapViewerRoleToDto } from './mapper.ts'
import type { ViewerRole } from '../model/types.ts'

export async function getViewerContext(signal?: AbortSignal) {
  const response = await requestJson<ViewerContextDto>('/api/viewer/context', {
    signal,
  })

  return mapViewerContextDto(response)
}

export async function updateViewerContext(role: ViewerRole) {
  const response = await requestJson<
    ViewerContextDto,
    {
      role: ViewerRole
    }
  >('/api/viewer/context', {
    method: 'PATCH',
    body: {
      role: mapViewerRoleToDto(role),
    },
  })

  return mapViewerContextDto(response)
}
