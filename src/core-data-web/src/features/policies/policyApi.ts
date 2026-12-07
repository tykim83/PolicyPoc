import { getJson, getJsonWithETag, sendJson, toQueryString } from '../../shared/http'
import type { PolicyDetail, PolicyFilters, PolicyForm, PolicySummary } from './policyTypes'

export async function fetchPolicies(filters: PolicyFilters): Promise<PolicySummary[]> {
  const response = await getJson<{ items: PolicySummary[] }>(`/policies${toQueryString(filters)}`)
  return response.items
}

// The ETag comes back in a header; we keep it on the policy so Edit can send it back.
export async function fetchPolicy(id: string): Promise<PolicyDetail> {
  const { data, etag } = await getJsonWithETag<PolicyDetail>(`/policies/${id}`)
  return { ...data, etag }
}

type Saved = { id: string; policyNumber: string }

export function createPolicy(form: PolicyForm): Promise<Saved> {
  return sendJson<Saved>('POST', '/policies', form)
}

// 412 when someone else saved the policy after `etag` was read.
export function updatePolicy(id: string, form: PolicyForm, etag: string): Promise<Saved> {
  return sendJson<Saved>('PUT', `/policies/${id}`, form, etag)
}
