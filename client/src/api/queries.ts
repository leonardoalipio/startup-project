import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useSession } from '../auth/session'
import { api, unwrap, type NewTodo } from './client'

const queryKeys = {
  todos: (userId: string) => ['todos', userId] as const,
}

export function useTodos() {
  const { userId } = useSession()
  return useQuery({
    queryKey: queryKeys.todos(userId),
    queryFn: async () => unwrap(await api.GET('/todos', { params: { query: { userId } } })),
  })
}

function useTodoMutation<T>(mutationFn: (input: T, userId: string) => Promise<unknown>) {
  const { userId } = useSession()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: T) => mutationFn(input, userId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.todos(userId) }),
  })
}

export function useCreateTodo() {
  return useTodoMutation(async (todo: NewTodo, userId) => unwrap(await api.POST('/todos', { body: { ...todo, userId } })))
}

export function useCompleteTodo() {
  return useTodoMutation(async (id: string) => unwrap(await api.PUT('/todos/{id}/complete', { params: { path: { id } } })))
}

export function useDeleteTodo() {
  return useTodoMutation(async (id: string) => unwrap(await api.DELETE('/todos/{id}', { params: { path: { id } } })))
}
