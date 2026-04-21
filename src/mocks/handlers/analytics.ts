import { http, HttpResponse } from 'msw'
import { fakeDatabase } from '../server/fakeDatabase.ts'
import { createErrorResponse } from './utils.ts'

export const analyticsHandlers = [
  http.get('/api/dashboard/summary', ({ request }) => {
    try {
      return HttpResponse.json(fakeDatabase.getSummary(new URL(request.url).searchParams))
    } catch (error) {
      return createErrorResponse(error)
    }
  }),
  http.get('/api/dashboard/activity', ({ request }) => {
    try {
      return HttpResponse.json(fakeDatabase.getActivity(new URL(request.url).searchParams))
    } catch (error) {
      return createErrorResponse(error)
    }
  }),
  http.get('/api/dashboard/pr-size-distribution', ({ request }) => {
    try {
      return HttpResponse.json(
        fakeDatabase.getDistribution(new URL(request.url).searchParams),
      )
    } catch (error) {
      return createErrorResponse(error)
    }
  }),
  http.get('/api/dashboard/commit-heatmap', ({ request }) => {
    try {
      return HttpResponse.json(fakeDatabase.getHeatmap(new URL(request.url).searchParams))
    } catch (error) {
      return createErrorResponse(error)
    }
  }),
]
