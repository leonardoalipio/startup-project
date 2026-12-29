import { useMutation } from '@tanstack/react-query'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { api, unwrap } from '../../api/client'
import { session, useSession } from '../../auth/session'
import { Button, ErrorAlert, Field } from '../../components/ui'
import { useDesign } from '../../design'

type Credentials = { email: string; password: string; firstName: string; lastName: string }

export function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const { Auth } = useDesign()
  const { isAuthenticated } = useSession()
  const location = useLocation()
  const registering = mode === 'register'

  const submit = useMutation({
    mutationFn: async (data: Credentials) => {
      if (registering) unwrap(await api.POST('/users/register', { body: data }))
      const { email, password } = data
      session.set(unwrap(await api.POST('/users/login', { body: { email, password } })))
    },
  })

  if (isAuthenticated) return <Navigate to={(location.state as { from?: string } | null)?.from ?? '/'} replace />

  return (
    <Auth>
      <h1 className="mb-6 font-display text-xl font-semibold">{registering ? 'Criar conta' : 'Entrar'}</h1>
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault()
          submit.mutate(Object.fromEntries(new FormData(event.currentTarget)) as Credentials)
        }}
      >
        {registering && (
          <div className="grid grid-cols-2 gap-3">
            <Field label="Nome" name="firstName" autoComplete="given-name" required />
            <Field label="Sobrenome" name="lastName" autoComplete="family-name" required />
          </div>
        )}
        <Field label="E-mail" name="email" type="email" autoComplete="email" required />
        <Field label="Senha" name="password" type="password" autoComplete={registering ? 'new-password' : 'current-password'} minLength={registering ? 8 : undefined} required />
        <ErrorAlert error={submit.error} />
        <Button disabled={submit.isPending} className="w-full">{registering ? 'Criar conta' : 'Entrar'}</Button>
      </form>
      <p className="mt-6 text-sm text-muted">
        {registering ? 'Já tem conta? ' : 'Ainda não tem conta? '}
        <Link to={registering ? '/login' : '/cadastro'} state={location.state} className="font-semibold text-accent hover:underline">{registering ? 'Entrar' : 'Criar conta'}</Link>
      </p>
    </Auth>
  )
}
