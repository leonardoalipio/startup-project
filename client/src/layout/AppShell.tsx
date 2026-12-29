import { useQueryClient } from '@tanstack/react-query'
import { Outlet } from 'react-router-dom'
import { session, useSession } from '../auth/session'
import { useDesign } from '../design'

/** Signed-in frame: the current design draws the menu and header around the page. */
export function AppShell() {
  const { Shell } = useDesign()
  const { email } = useSession()
  const queryClient = useQueryClient()

  function signOut() {
    session.clear()
    queryClient.clear()
  }

  return <Shell email={email ?? ''} onSignOut={signOut}><Outlet /></Shell>
}
