import { ListTodo, SwatchBook, type LucideIcon } from 'lucide-react'

export type NavigationItem = { to: string; label: string; icon: LucideIcon }

/** Menu of every design; the routes live in routes.tsx. */
export const navigation: NavigationItem[] = [
  { to: '/', label: 'Tarefas', icon: ListTodo },
  { to: '/componentes', label: 'Componentes', icon: SwatchBook },
]
