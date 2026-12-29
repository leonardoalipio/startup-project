import type { ReactNode } from 'react'
import { APP_NAME } from '../../app'

export function Auth({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center p-5">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-card bg-surface shadow-xl md:grid-cols-2">
        <div className="flex items-end bg-(--rail) p-8 text-white md:min-h-[34rem] md:p-12">
          <p className="text-3xl font-semibold tracking-tight md:text-4xl">{APP_NAME}</p>
        </div>
        <main className="self-center p-8 md:p-12">{children}</main>
      </div>
    </div>
  )
}
