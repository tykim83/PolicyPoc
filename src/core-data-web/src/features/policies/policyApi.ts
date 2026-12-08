import { getJson, sendJson, toQueryString } from '../../shared/http'
import type { PolicyDetail, PolicyFilters, PolicyForm, PolicySummary } from './policyTypes'

export async function fetchPolicies(filters: PolicyFilters): Promise<PolicySummary[]> {
  const response = await getJson<{ items: PolicySummary[] }>(`/policies${toQueryString(filters)}`)
  return response.items
}

export function fetchPolicy(id: string): Promise<PolicyDetail> {
  return getJson<PolicyDetail>(`/policies/${id}`)
}

type Saved = { id: string; policyNumber: string }

export function createPolicy(form: PolicyForm): Promise<Saved> {
  return sendJson<Saved>('POST', '/policies', form)
}

export function updatePolicy(id: string, form: PolicyForm): Promise<Saved> {
  return sendJson<Saved>('PUT', `/policies/${id}`, form)
}
