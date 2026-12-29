import { Badge, Button, Empty, ErrorAlert, Field, Page, Panel } from '../../components/ui'

// Full class names, so Tailwind finds them.
const colors = [
  ['canvas', 'bg-canvas'],
  ['surface', 'bg-surface'],
  ['sunken', 'bg-sunken'],
  ['ink', 'bg-ink'],
  ['muted', 'bg-muted'],
  ['line', 'bg-line'],
  ['accent', 'bg-accent'],
  ['accent-soft', 'bg-accent-soft'],
  ['danger', 'bg-danger'],
  ['danger-soft', 'bg-danger-soft'],
]

/** Living reference of the current design: tokens and components of components/ui.tsx. */
export function StyleguidePage() {
  return (
    <Page title="Componentes" description="Tokens e componentes do design atual.">
      <Panel title="Cores">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {colors.map(([name, className]) => (
            <li key={name} className="text-xs text-muted"><div className={`mb-1.5 h-12 rounded-control border border-line ${className}`} />{name}</li>
          ))}
        </ul>
      </Panel>
      <Panel title="Botões e etiquetas">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primário</Button>
          <Button variant="secondary">Secundário</Button>
          <Button variant="danger">Excluir</Button>
          <Button disabled>Desabilitado</Button>
          <Badge>Neutra</Badge>
          <Badge tone="accent">Destaque</Badge>
          <Badge tone="danger">Atenção</Badge>
        </div>
      </Panel>
      <Panel title="Formulário e estados">
        <div className="space-y-4">
          <Field label="Nome" placeholder="Ex.: Maria Souza" />
          <ErrorAlert error={new Error('Mensagem de erro vinda da API.')} />
          <Empty>Estado vazio de uma lista.</Empty>
        </div>
      </Panel>
    </Page>
  )
}
