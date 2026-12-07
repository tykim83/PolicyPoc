import { atom } from 'jotai'
import { getJson } from '../../shared/http'
import type { Client } from './clientTypes'

// Loaded once and cached: clients and schemes for the wizard and the detail page.
export const clientsAtom = atom(async () => {
  const response = await getJson<{ items: Client[] }>('/clients')
  return response.items
})
