import { atomWithRefresh } from 'jotai/utils'
import { fetchEntities } from './entityApi'
import type { EntityRole } from './entityTypes'

// Entities to pick from, by role (GET /api/v1/entities?role=...).
// Call the setter with no arguments to refetch, e.g. after creating one.
export const insurersAtom = atomWithRefresh(() => fetchEntities('Insurer'))
export const brokersAtom = atomWithRefresh(() => fetchEntities('Broker'))
export const reInsurersAtom = atomWithRefresh(() => fetchEntities('ReInsurer'))
export const captivesAtom = atomWithRefresh(() => fetchEntities('Captive'))
export const policyholdersAtom = atomWithRefresh(() => fetchEntities('Policyholder'))

export const entityListAtoms: Record<EntityRole, typeof insurersAtom> = {
  Insurer: insurersAtom, Broker: brokersAtom, ReInsurer: reInsurersAtom, Captive: captivesAtom, Policyholder: policyholdersAtom,
}
