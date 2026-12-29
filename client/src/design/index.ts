import { useSyncExternalStore, type ComponentType, type ReactNode } from 'react'

export type ShellProps = { email: string; onSignOut: () => void; children: ReactNode }

/** A design system: theme.css gives values to the tokens of index.css, Shell and Auth are the layouts. */
export type Design = {
  id: string
  label: string
  Shell: ComponentType<ShellProps>
  Auth: ComponentType<{ children: ReactNode }>
}

// Every folder here is a design: adding or deleting a folder is all it takes.
const modules = import.meta.glob<{ design: Design }>('./*/index.ts', { eager: true })
export const designs = Object.values(modules).map((module) => module.design)

const STORAGE_KEY = 'startup-project.design'
const listeners = new Set<() => void>()
let current = designs.find((design) => design.id === localStorage.getItem(STORAGE_KEY)) ?? designs[0]
document.documentElement.dataset.design = current.id

export function setDesign(id: string) {
  current = designs.find((design) => design.id === id) ?? current
  document.documentElement.dataset.design = current.id
  localStorage.setItem(STORAGE_KEY, current.id)
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useDesign() {
  return useSyncExternalStore(subscribe, () => current)
}
