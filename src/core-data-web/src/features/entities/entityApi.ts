import { getJson, sendJson } from '../../shared/http'
import type { Address } from '../../shared/types'
import type { Entity, EntityRole } from './entityTypes'

export async function fetchEntities(role: EntityRole): Promise<Entity[]> {
  return (await getJson<{ items: Entity[] }>(`/entities?role=${role}`)).items
}

export type NewEntity = { name: string; phone: string; address: Address; roles: EntityRole[] }

export function createEntity(entity: NewEntity): Promise<Entity> {
  return sendJson<Entity>('POST', '/entities', entity)
}
