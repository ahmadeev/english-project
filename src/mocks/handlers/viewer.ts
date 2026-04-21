import { http, HttpResponse } from 'msw'
import { fakeDatabase } from '../server/fakeDatabase.ts'
import { createErrorResponse } from './utils.ts'

export const viewerHandlers = [
  http.get('/api/viewer/context', () => HttpResponse.json(fakeDatabase.getViewerContext())),
  http.patch('/api/viewer/context', async ({ request }) => {
    try {
      const payload = (await request.json()) as { role: 'engineering_manager' | 'team_lead' | 'team_member' }

      return HttpResponse.json(fakeDatabase.updateViewerRole(payload.role))
    } catch (error) {
      return createErrorResponse(error)
    }
  }),
]
