import { getJson, sendJson } from '../../shared/http'
import type { Address } from '../../shared/types'
import type { Entity, EntityForm, EntityRole } from './entityTypes'

export async function fetchEntities(role: EntityRole): Promise<Entity[]> {
  return (await getJson<{ items: Entity[] }>(`/entities?role=${role}`)).items
}

// Create and update return the saved addresses, with their ids.
export type SavedEntity = { id: string; name: string; addresses: Address[] }

// Empty strings become null, like the policy form.
const clean = (form: EntityForm) => JSON.parse(JSON.stringify(form, (_key, value) => (value === '' ? null : value)))

export function createEntity(form: EntityForm): Promise<SavedEntity> {
  return sendJson<SavedEntity>('POST', '/entities', clean(form))
}

export function updateEntity(id: string, form: EntityForm): Promise<SavedEntity> {
  return sendJson<SavedEntity>('PUT', `/entities/${id}`, clean(form))
}
