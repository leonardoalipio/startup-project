import { LogOut } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import type { ShellProps } from '..'
import { APP_NAME } from '../../app'
import { navigation } from '../../layout/navigation'

const itemClass = ({ isActive }: { isActive: boolean }) =>
  `flex size-10 items-center justify-center rounded-control transition ${isActive ? 'bg-accent text-accent-ink' : 'text-muted hover:bg-sunken hover:text-ink'}`

export function Shell({ email, onSignOut, children }: ShellProps) {
  return (
    <div className="grid min-h-screen grid-cols-[3.5rem_1fr] grid-rows-[3rem_1fr]">
      <header className="sticky top-0 z-10 col-span-2 flex items-center justify-between gap-4 border-b border-line bg-surface px-4">
        <p className="truncate font-display text-sm font-semibold">{APP_NAME}</p>
        <p className="truncate font-display text-xs text-muted">{email}</p>
      </header>
      <aside className="sticky top-12 flex h-[calc(100vh-3rem)] flex-col items-center justify-between border-r border-line bg-surface py-2">
        <nav aria-label="Principal" className="flex flex-col gap-1">
          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end aria-label={label} title={label} className={itemClass}><Icon size={18} aria-hidden /></NavLink>
          ))}
        </nav>
        <button onClick={onSignOut} aria-label="Sair" title="Sair" className="flex size-10 items-center justify-center rounded-control text-muted hover:bg-sunken hover:text-ink"><LogOut size={18} aria-hidden /></button>
      </aside>
      <main className="min-w-0 p-4 pb-20 md:p-6 md:pb-20">{children}</main>
    </div>
  )
}
