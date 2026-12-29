import { Check, Plus, Trash2 } from 'lucide-react'
import { useCompleteTodo, useCreateTodo, useDeleteTodo, useTodos } from '../../api/queries'
import { Badge, Button, Empty, ErrorAlert, Field, Page, Panel } from '../../components/ui'

export function TodosPage() {
  const todos = useTodos()
  const create = useCreateTodo()
  const complete = useCompleteTodo()
  const remove = useDeleteTodo()

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const description = String(new FormData(form).get('description'))
    create.mutate({ description, labels: [], priority: 0 }, { onSuccess: () => form.reset() })
  }

  return (
    <Page title="Tarefas" description="Exemplo de funcionalidade completa, do banco à tela.">
      <Panel title="Nova tarefa">
        <form onSubmit={submit} className="flex flex-wrap items-end gap-3">
          <Field label="Descrição" name="description" required maxLength={255} className="min-w-52 flex-1" />
          <Button disabled={create.isPending}><Plus size={16} aria-hidden />Adicionar</Button>
        </form>
      </Panel>
      <ErrorAlert error={create.error ?? complete.error ?? remove.error ?? todos.error} />
      <Panel title="Lista">
        {todos.isPending && <Empty>Carregando…</Empty>}
        {todos.data?.length === 0 && <Empty>Nenhuma tarefa ainda. Adicione a primeira acima.</Empty>}
        <ul className="divide-y divide-line">
          {todos.data?.map(({ id, description, isCompleted }) => (
            <li key={id} className="flex items-center gap-3 py-row">
              <span className={`min-w-0 flex-1 text-sm break-words ${isCompleted ? 'text-muted line-through' : ''}`}>{description}</span>
              {isCompleted
                ? <Badge tone="accent">Concluída</Badge>
                : <Button variant="secondary" disabled={complete.isPending} onClick={() => complete.mutate(id)}><Check size={16} aria-hidden />Concluir</Button>}
              <Button variant="danger" disabled={remove.isPending} aria-label={`Excluir ${description}`} onClick={() => remove.mutate(id)}><Trash2 size={16} aria-hidden /></Button>
            </li>
          ))}
        </ul>
      </Panel>
    </Page>
  )
}
