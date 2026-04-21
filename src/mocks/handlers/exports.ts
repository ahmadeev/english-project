import { http, HttpResponse } from 'msw'
import { fakeDatabase } from '../server/fakeDatabase.ts'
import { createErrorResponse } from './utils.ts'

export const exportHandlers = [
  http.get('/api/exports/history', () =>
    HttpResponse.json(fakeDatabase.getExportHistory()),
  ),
  http.post('/api/exports/json', async ({ request }) => {
    try {
      const payload = (await request.json()) as {
        teamIds: string[]
        timeRange: {
          timePreset: 'custom' | 'last30Days' | 'last7Days'
        }
      }

      return HttpResponse.json(
        fakeDatabase.createJsonExport(payload.teamIds, payload.timeRange.timePreset),
      )
    } catch (error) {
      return createErrorResponse(error)
    }
  }),
]
