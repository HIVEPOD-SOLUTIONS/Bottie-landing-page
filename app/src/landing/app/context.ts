import { createContext, useContext } from 'react'
import type { AppDemo } from './useAppDemo'

/** `hint` names the control to pulse next, for the guided tour. */
export const AppContext = createContext<(AppDemo & { hint?: string }) | null>(null)

export function useApp() {
  const app = useContext(AppContext)
  if (!app) throw new Error('useApp needs an AppContext')
  return app
}
