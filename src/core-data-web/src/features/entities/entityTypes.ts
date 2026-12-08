import type { Address } from '../../shared/types'

export type EntityRole = 'Insurer' | 'Broker' | 'ReInsurer' | 'Captive'

export const entityRoleLabels: Record<EntityRole, string> = { Insurer: 'Insurer', Broker: 'Broker', ReInsurer: 'Re-insurer', Captive: 'Captive' }

export type Entity = {
  id: string
  name: string
  phone: string | null
  address: Address | null
  roles: string[]
}
