import type { ReactNode } from 'react'
import { APP_NAME } from '../../app'

export function Auth({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-sm rounded-card border border-line bg-surface">
        <p className="border-b border-line px-5 py-3 font-display text-sm font-semibold">{APP_NAME}</p>
        <main className="p-5">{children}</main>
      </div>
    </div>
  )
}
