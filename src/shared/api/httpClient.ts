import { ApiError } from './ApiError.ts'

type QueryValue = boolean | number | string | undefined

interface RequestOptions<TBody> {
  method?: 'GET' | 'PATCH' | 'POST'
  body?: TBody
  query?: Record<string, QueryValue>
  signal?: AbortSignal
}

interface ApiErrorResponseDto {
  error: {
    code: string
    message: string
  }
}

function buildUrl(path: string, query?: Record<string, QueryValue>) {
  const url = new URL(path, window.location.origin)

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        url.searchParams.set(key, String(value))
      }
    })
  }

  return `${url.pathname}${url.search}`
}

export async function requestJson<TResponse, TBody = undefined>(
  path: string,
  options?: RequestOptions<TBody>,
) {
  const response = await fetch(buildUrl(path, options?.query), {
    method: options?.method ?? 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    body: options?.body ? JSON.stringify(options.body) : undefined,
    signal: options?.signal,
  })

  const payload = (await response.json()) as TResponse | ApiErrorResponseDto

  if (!response.ok) {
    const errorResponse = payload as ApiErrorResponseDto

    throw new ApiError(
      errorResponse.error.code,
      errorResponse.error.message,
      response.status,
    )
  }

  return payload as TResponse
}
