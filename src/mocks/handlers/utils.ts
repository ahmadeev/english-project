import { HttpResponse } from 'msw'
import { FakeServerError } from '../server/fakeDatabase.ts'

export function createErrorResponse(error: unknown) {
  if (error instanceof FakeServerError) {
    return HttpResponse.json(
      {
        error: {
          code: error.code,
          message: error.message,
        },
      },
      {
        status: error.status,
      },
    )
  }

  return HttpResponse.json(
    {
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Unexpected mock server error.',
      },
    },
    {
      status: 500,
    },
  )
}
