import { useSyncExternalStore } from 'react'

const ACCESS_TOKEN_KEY = 'startup-project.access-token'
const REFRESH_TOKEN_KEY = 'startup-project.refresh-token'
const REFRESH_MARGIN_SECONDS = 60

type Claims = { sub?: string; email?: string; exp?: number }
type Listener = () => void

const listeners = new Set<Listener>()
let refreshing: Promise<string | null> | null = null

function read(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function write(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, value)
  } catch {
    // Storage can be unavailable (private mode); the session then lasts for this page only.
  }
}

function decode(token: string | null): Claims | null {
  if (!token) return null
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(atob(payload)) as Claims
  } catch {
    return null
  }
}

function notify() {
  listeners.forEach((listener) => listener())
}

function expiresSoon(token: string) {
  const exp = decode(token)?.exp
  return exp !== undefined && exp - Date.now() / 1000 < REFRESH_MARGIN_SECONDS
}

async function refresh(apiUrl: string): Promise<string | null> {
  const refreshToken = read(REFRESH_TOKEN_KEY)
  if (!refreshToken) return null
  try {
    const response = await fetch(`${apiUrl}/users/refresh-token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    })
    // Another tab may have rotated the shared refresh token first; reuse its fresh tokens.
    if (!response.ok) return read(REFRESH_TOKEN_KEY) !== refreshToken ? read(ACCESS_TOKEN_KEY) : null
    const tokens = (await response.json()) as { accessToken: string; refreshToken: string }
    session.set(tokens)
    return tokens.accessToken
  } catch {
    return null
  }
}

/** The signed-in user's tokens, kept in localStorage and shared across the app. */
export const session = {
  accessToken: () => read(ACCESS_TOKEN_KEY),

  set(tokens: { accessToken: string; refreshToken: string }) {
    write(ACCESS_TOKEN_KEY, tokens.accessToken)
    write(REFRESH_TOKEN_KEY, tokens.refreshToken)
    notify()
  },

  clear() {
    if (read(ACCESS_TOKEN_KEY) === null && read(REFRESH_TOKEN_KEY) === null) return
    write(ACCESS_TOKEN_KEY, null)
    write(REFRESH_TOKEN_KEY, null)
    notify()
  },

  subscribe(listener: Listener) {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },

  /** Returns a usable access token, refreshing it first when it is about to expire. */
  async validAccessToken(apiUrl: string): Promise<string | null> {
    const token = read(ACCESS_TOKEN_KEY)
    if (!token || !expiresSoon(token)) return token
    refreshing ??= refresh(apiUrl).finally(() => {
      refreshing = null
    })
    const refreshed = await refreshing
    if (!refreshed) session.clear()
    return refreshed
  },
}

export type SessionInfo = { isAuthenticated: boolean; userId: string; email: string | null }

export function useSession(): SessionInfo {
  const token = useSyncExternalStore(session.subscribe, session.accessToken)
  const claims = decode(token)
  return {
    isAuthenticated: claims !== null,
    userId: claims?.sub ?? '',
    email: claims?.email ?? null,
  }
}
