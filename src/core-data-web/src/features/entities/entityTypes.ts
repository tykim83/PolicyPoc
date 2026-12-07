import type { Address } from '../../shared/types'

export type EntityRole = 'Insurer' | 'Broker'

export type Entity = {
  id: string
  name: string
  phone: string | null
  address: Address | null
  roles: string[]
}
