import { designs, setDesign, useDesign } from '.'

/** Compares the example designs. Disappears once a single design is left. */
export function DesignSwitcher() {
  const design = useDesign()
  if (designs.length < 2) return null
  return (
    <label className="fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-control border border-line bg-surface px-3 py-2 text-xs text-muted shadow-lg">
      Design
      <select value={design.id} onChange={(event) => setDesign(event.target.value)} className="bg-surface font-semibold text-ink">
        {designs.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
      </select>
    </label>
  )
}
