import { http, HttpResponse } from 'msw'
import { fakeDatabase } from '../server/fakeDatabase.ts'
import { createErrorResponse } from './utils.ts'

export const teamsHandlers = [
  http.get('/api/teams/options', () =>
    HttpResponse.json(fakeDatabase.getTeamOptions()),
  ),
  http.get('/api/teams/export.csv', () =>
    HttpResponse.json(fakeDatabase.exportTeamsCsv()),
  ),
  http.get('/api/teams', ({ request }) => {
    try {
      return HttpResponse.json(fakeDatabase.getTeamsList(new URL(request.url).searchParams))
    } catch (error) {
      return createErrorResponse(error)
    }
  }),
  http.get('/api/teams/:teamId', ({ params }) => {
    try {
      return HttpResponse.json(fakeDatabase.getTeamDetail(String(params.teamId)))
    } catch (error) {
      return createErrorResponse(error)
    }
  }),
  http.get('/api/teams/:teamId/members', ({ params, request }) => {
    try {
      return HttpResponse.json(
        fakeDatabase.getTeamMembers(
          String(params.teamId),
          new URL(request.url).searchParams,
        ),
      )
    } catch (error) {
      return createErrorResponse(error)
    }
  }),
]
