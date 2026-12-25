import { createContext, useContext } from 'react'

export const CustomerContext = createContext(null)

export function useCustomer() {
  const ctx = useContext(CustomerContext)
  if (!ctx) {
    throw new Error('useCustomer must be used inside CustomerProvider')
  }
  return ctx
}
