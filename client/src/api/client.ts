import createClient, { type Middleware } from 'openapi-fetch'
import { session } from '../auth/session'
import type { components, paths } from './schema'

/** Same origin: Vite (development) and nginx (production) forward /api to the API. */
export const API_URL = '/api'

type Schemas = components['schemas']
export type Todo = Schemas['Application.Todos.Get.TodoResponse']
export type NewTodo = Omit<Schemas['Web.Api.Endpoints.Todos.Create-Request'], 'userId'>
export type NewUser = Schemas['Web.Api.Endpoints.Users.Register-Request']

type Problem = { title?: string; detail?: string; errors?: { description: string }[] }

export class ApiError extends Error {
  readonly status: number

  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

const PUBLIC_PATHS = new Set(['/users/login', '/users/register', '/users/refresh-token'])

const auth: Middleware = {
  async onRequest({ request, schemaPath }) {
    if (PUBLIC_PATHS.has(schemaPath)) return request
    const token = await session.validAccessToken(API_URL)
    if (token) request.headers.set('Authorization', `Bearer ${token}`)
    return request
  },
  onResponse({ response, schemaPath }) {
    if (response.status === 401 && !PUBLIC_PATHS.has(schemaPath)) session.clear()
    return response
  },
}

/** Typed client generated from the API's OpenAPI contract (see `npm run api`). */
export const api = createClient<paths>({ baseUrl: API_URL })
api.use(auth)

/** Returns the response data, or throws an {@link ApiError} carrying the server's problem detail. */
export function unwrap<T>(result: { data?: T; error?: unknown; response: Response }): T {
  if (result.error !== undefined || !result.response.ok) {
    const problem = result.error as Problem | undefined
    const validation = problem?.errors?.map((item) => item.description).join(' ')
    throw new ApiError(
      validation || problem?.detail || problem?.title || `Falha na API (${result.response.status})`,
      result.response.status,
    )
  }
  return result.data as T
}

export function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Não foi possível concluir a operação.'
}
