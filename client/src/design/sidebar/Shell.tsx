import { LogOut } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import type { ShellProps } from '..'
import { APP_NAME } from '../../app'
import { navigation } from '../../layout/navigation'

const itemClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 whitespace-nowrap rounded-control px-3 py-2.5 text-sm transition ${isActive ? 'bg-white/15 font-semibold text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'}`

export function Shell({ email, onSignOut, children }: ShellProps) {
  return (
    <div className="min-h-screen lg:pl-64">
      <aside className="flex items-center gap-2 bg-(--rail) px-4 py-3 text-white lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:flex-col lg:items-stretch lg:p-5">
        <p className="hidden px-3 py-2 font-semibold sm:block lg:mb-6">{APP_NAME}</p>
        <nav aria-label="Principal" className="flex min-w-0 flex-1 gap-1 overflow-x-auto lg:flex-col">
          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end className={itemClass}><Icon size={18} aria-hidden />{label}</NavLink>
          ))}
        </nav>
        <p className="hidden truncate px-3 text-xs text-white/70 lg:block" title={email}>{email}</p>
        <button onClick={onSignOut} className="flex items-center gap-3 rounded-control px-3 py-2.5 text-sm text-white/70 hover:bg-white/10 hover:text-white">
          <LogOut size={18} aria-hidden /><span className="max-lg:sr-only">Sair</span>
        </button>
      </aside>
      <main className="mx-auto max-w-6xl px-4 py-8 pb-24 md:px-10 md:py-10">{children}</main>
    </div>
  )
}
