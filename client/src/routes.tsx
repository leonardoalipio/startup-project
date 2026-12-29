import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AuthPage } from './features/auth/AuthPage'
import { StyleguidePage } from './features/styleguide/StyleguidePage'
import { TodosPage } from './features/todos/TodosPage'
import { AppShell } from './layout/AppShell'
import { RequireAuth } from './layout/RequireAuth'

export const router = createBrowserRouter([
  { path: '/login', element: <AuthPage key="login" mode="login" /> },
  { path: '/cadastro', element: <AuthPage key="register" mode="register" /> },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <AppShell />,
        children: [
          { index: true, element: <TodosPage /> },
          { path: 'componentes', element: <StyleguidePage /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])
