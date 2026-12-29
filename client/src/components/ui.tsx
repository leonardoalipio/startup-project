import { useId, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react'
import { errorMessage } from '../api/client'

const buttonStyles = {
  primary: 'bg-accent text-accent-ink hover:opacity-90',
  secondary: 'border border-line bg-surface text-ink hover:bg-sunken',
  danger: 'text-danger hover:bg-danger-soft',
}

export function Button({ variant = 'primary', className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof buttonStyles }) {
  return <button {...props} className={`inline-flex items-center justify-center gap-2 rounded-control px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${buttonStyles[variant]} ${className}`} />
}

export function Field({ label, className = '', ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      <input id={id} {...props} className="w-full rounded-control border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted" />
    </div>
  )
}

export function Page({ title, description, action, children }: { title: string; description?: string; action?: ReactNode; children: ReactNode }) {
  return (
    <>
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">{title}</h1>
          {description && <p className="mt-2 text-sm text-muted">{description}</p>}
        </div>
        {action}
      </header>
      <div className="space-y-6">{children}</div>
    </>
  )
}

export function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-card border border-line bg-surface p-panel">
      <h2 className="mb-4 font-display font-semibold">{title}</h2>
      {children}
    </section>
  )
}

const badgeStyles = {
  neutral: 'bg-sunken text-muted',
  accent: 'bg-accent-soft text-ink',
  danger: 'bg-danger-soft text-danger',
}

export function Badge({ tone = 'neutral', children }: { tone?: keyof typeof badgeStyles; children: ReactNode }) {
  return <span className={`inline-flex rounded-control px-2 py-0.5 text-xs font-medium ${badgeStyles[tone]}`}>{children}</span>
}

export function ErrorAlert({ error }: { error: unknown }) {
  if (!error) return null
  return <p role="alert" className="rounded-control bg-danger-soft px-4 py-3 text-sm text-danger">{errorMessage(error)}</p>
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="py-10 text-center text-sm text-muted">{children}</p>
}
