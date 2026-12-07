// Every call goes to version 1 of the API (Vite proxies /api to the Function App).
const apiBase = '/api/v1'

// Error from the API (ProblemDetails). For 400/409 `fieldErrors` holds the field errors: { "drivers[0].lastName": ["..."] }.
export class ApiError extends Error {
  status: number
  fieldErrors: Record<string, string[]>

  constructor(status: number, fieldErrors: Record<string, string[]> = {}, detail?: string) {
    super(Object.values(fieldErrors).flat().join(' · ') || detail || `Request failed (${status})`)
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

export async function getJson<T>(path: string): Promise<T> {
  return (await send<T>('GET', path)).data
}

// Same as getJson, plus the ETag header (needed to update the resource later).
export function getJsonWithETag<T>(path: string): Promise<{ data: T; etag: string }> {
  return send<T>('GET', path)
}

export async function sendJson<T>(method: 'POST' | 'PUT', path: string, body: unknown, ifMatch?: string): Promise<T> {
  return (await send<T>(method, path, body, ifMatch)).data
}

async function send<T>(method: string, path: string, body?: unknown, ifMatch?: string) {
  const headers: Record<string, string> = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (ifMatch) headers['If-Match'] = ifMatch

  const response = await fetch(apiBase + path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  })

  if (!response.ok) {
    const problem = await response.json().catch(() => null)
    throw new ApiError(response.status, problem?.errors ?? {}, problem?.detail ?? problem?.title)
  }

  return { data: (await response.json()) as T, etag: response.headers.get('ETag') ?? '' }
}

// Builds "?a=1&b=2", skipping empty values.
export function toQueryString(params: Record<string, string>): string {
  const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value !== ''))
  const text = query.toString()
  return text ? `?${text}` : ''
}
