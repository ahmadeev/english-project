import { http, HttpResponse } from 'msw'
import { fakeDatabase } from '../server/fakeDatabase.ts'
import { createErrorResponse } from './utils.ts'

export const reportsHandlers = [
  http.get('/api/issues/reports', ({ request }) => {
    try {
      return HttpResponse.json(
        fakeDatabase.getReportsList(new URL(request.url).searchParams),
      )
    } catch (error) {
      return createErrorResponse(error)
    }
  }),
]
