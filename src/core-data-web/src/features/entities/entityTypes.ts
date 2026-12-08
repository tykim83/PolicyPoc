import type { Address } from '../../shared/types'

export type EntityRole = 'Insurer' | 'Broker' | 'ReInsurer' | 'Captive' | 'Policyholder'

export const entityRoleLabels: Record<EntityRole, string> = {
  Insurer: 'Insurer', Broker: 'Broker', ReInsurer: 'Re-insurer', Captive: 'Captive', Policyholder: 'Policyholder',
}

export type EntityType = 'Person' | 'Organisation'

export type Vulnerability = { adaptation: string | null; other: string | null }

// GET /api/v1/entities. `name` is the organisation name, or the person's full name.
export type Entity = {
  id: string
  entityType: EntityType
  name: string
  title: string | null
  firstName: string | null
  middleName: string | null
  lastName: string | null
  dateOfBirth: string | null
  vulnerability: Vulnerability | null
  email: string | null
  phone: string | null
  addresses: Address[]
  roles: string[]
}

// Body of POST /api/v1/entities and PUT /api/v1/entities/{id}.
export type EntityForm = Omit<Entity, 'id'>

export const newEntityForm = (entityType: EntityType, role: EntityRole): EntityForm => ({
  entityType, name: '', title: '', firstName: '', middleName: '', lastName: '', dateOfBirth: '', vulnerability: null,
  email: '', phone: '', addresses: [], roles: [role],
})

export const entityToForm = ({ id: _id, ...form }: Entity): EntityForm => form
