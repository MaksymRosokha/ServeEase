import { createContext, useContext } from 'react'

export const ProviderContext = createContext(null)

export function useProvider() {
  const ctx = useContext(ProviderContext)
  if (!ctx) throw new Error('useProvider must be used inside ProviderProvider')
  return ctx
}
