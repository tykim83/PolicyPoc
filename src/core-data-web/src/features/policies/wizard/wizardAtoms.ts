import { atom, useAtom, useAtomValue } from 'jotai'
import { clientsAtom } from '../../clients/clientAtoms'
import type { PolicyDetail } from '../policyTypes'
import { draftFromPolicy, emptyDraft, type PolicyDraft } from './policyDraft'

// null = closed. In edit mode we keep the id, original number and ETag of the policy being changed.
export const wizardAtom = atom<{ mode: 'create' } | { mode: 'edit'; policyId: string; policyNumber: string; etag: string } | null>(null)
export const draftAtom = atom<PolicyDraft>(emptyDraft())
export const stepAtom = atom(0)

export const openCreateWizardAtom = atom(null, (_get, set) => {
  set(draftAtom, emptyDraft())
  set(stepAtom, 0)
  set(wizardAtom, { mode: 'create' })
})

export const openEditWizardAtom = atom(null, (_get, set, policy: PolicyDetail) => {
  set(draftAtom, draftFromPolicy(policy))
  set(stepAtom, 0)
  set(wizardAtom, { mode: 'edit', policyId: policy.id, policyNumber: policy.policyNumber, etag: policy.etag })
})

// The draft plus a shallow "patch" updater, used by every step.
export function useDraft() {
  const [draft, setDraft] = useAtom(draftAtom)
  const update = (patch: Partial<PolicyDraft>) => setDraft((d) => ({ ...d, ...patch }))
  return { draft, update }
}

// The client picked on step 1 (undefined until one is picked).
export function useDraftClient() {
  const clients = useAtomValue(clientsAtom)
  const { clientId } = useAtomValue(draftAtom)
  return clients.find((c) => c.id === clientId)
}
