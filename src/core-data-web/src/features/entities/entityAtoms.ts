import { atomWithRefresh } from 'jotai/utils'
import { fetchEntities } from './entityApi'

// Insurers and brokers to pick from (GET /api/v1/entities?role=...).
// Call the setter with no arguments to refetch, e.g. after creating one.
export const insurersAtom = atomWithRefresh(() => fetchEntities('Insurer'))
export const brokersAtom = atomWithRefresh(() => fetchEntities('Broker'))
