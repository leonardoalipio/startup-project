import type { ReactNode } from 'react'
import { APP_NAME } from '../../app'

export function Auth({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto min-h-screen max-w-md px-5 py-12 md:py-20">
      <p className="mb-12 border-b border-line pb-5 font-display text-3xl font-semibold tracking-tight">{APP_NAME}</p>
      <main>{children}</main>
    </div>
  )
}
