import { atom } from 'jotai'
import { atomWithRefresh, unwrap } from 'jotai/utils'
import { fetchPolicies, fetchPolicy } from './policyApi'
import type { PolicyFilters } from './policyTypes'

// What the user picked in the filter bar. Changing it refetches the list.
export const filtersAtom = atom<PolicyFilters>({ policyType: '', classOfBusiness: '', search: '' })

// The list. Call the setter with no arguments to refetch (e.g. after a save).
export const policiesQueryAtom = atomWithRefresh((get) => fetchPolicies(get(filtersAtom)))

// Same list, but keeps showing the previous result while the next one loads
// (undefined only on the very first load).
export const policiesAtom = unwrap(policiesQueryAtom, (previous) => previous)

// The policy open on the detail page; null = show the list.
export const selectedPolicyIdAtom = atom<string | null>(null)

// The open policy. Call the setter with no arguments to refetch (e.g. after an edit).
export const selectedPolicyAtom = atomWithRefresh(async (get) => {
  const id = get(selectedPolicyIdAtom)
  return id ? fetchPolicy(id) : null
})
