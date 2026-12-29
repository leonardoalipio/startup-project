import { NavLink } from 'react-router-dom'
import type { ShellProps } from '..'
import { APP_NAME } from '../../app'
import { navigation } from '../../layout/navigation'

const itemClass = ({ isActive }: { isActive: boolean }) =>
  `whitespace-nowrap border-b-2 py-3 text-sm transition ${isActive ? 'border-accent font-semibold text-ink' : 'border-transparent text-muted hover:text-ink'}`

export function Shell({ email, onSignOut, children }: ShellProps) {
  return (
    <div className="mx-auto min-h-screen max-w-3xl px-5">
      <header className="border-b border-line pt-8">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-display text-2xl font-semibold tracking-tight">{APP_NAME}</p>
          <p className="flex min-w-0 items-baseline gap-3 text-sm text-muted">
            <span className="truncate max-sm:hidden">{email}</span>
            <button onClick={onSignOut} className="font-medium text-accent hover:underline">Sair</button>
          </p>
        </div>
        <nav aria-label="Principal" className="mt-5 -mb-px flex gap-6 overflow-x-auto">
          {navigation.map(({ to, label }) => <NavLink key={to} to={to} end className={itemClass}>{label}</NavLink>)}
        </nav>
      </header>
      <main className="py-12 pb-24">{children}</main>
    </div>
  )
}
