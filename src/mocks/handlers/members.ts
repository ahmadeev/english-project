import { http, HttpResponse } from 'msw'
import { fakeDatabase } from '../server/fakeDatabase.ts'
import { createErrorResponse } from './utils.ts'

export const memberHandlers = [
  http.get('/api/members/options', ({ request }) => {
    try {
      const searchParams = new URL(request.url).searchParams

      return HttpResponse.json(
        fakeDatabase.getMemberOptions(searchParams.get('teamId') ?? undefined),
      )
    } catch (error) {
      return createErrorResponse(error)
    }
  }),
]
