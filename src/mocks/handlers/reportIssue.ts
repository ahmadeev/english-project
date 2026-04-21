import { http, HttpResponse } from 'msw'
import { fakeDatabase } from '../server/fakeDatabase.ts'
import { createErrorResponse } from './utils.ts'

export const reportIssueHandlers = [
  http.post('/api/issues/reports', async ({ request }) => {
    try {
      const payload = (await request.json()) as {
        anonymous: boolean
        category: 'collaboration_risk' | 'low_commit_activity' | 'oversized_pr' | 'review_delay'
        description: string
        memberId: string
        teamId: string
      }

      return HttpResponse.json(fakeDatabase.createIssueReport(payload))
    } catch (error) {
      return createErrorResponse(error)
    }
  }),
]
