import { useAtomValue, useSetAtom } from 'jotai'
import { useState } from 'react'
import { ApiError } from '../../../shared/http'
import { AddressLine } from '../../../shared/ui/AddressViews'
import { Checkbox, Segmented, SelectField } from '../../../shared/ui/fields'
import { OrganisationFields } from '../../../shared/ui/OrganisationFields'
import { createEntity, updateEntity, type SavedEntity } from '../../entities/entityApi'
import { policyholdersAtom } from '../../entities/entityAtoms'
import { entityToForm, newEntityForm, type EntityForm } from '../../entities/entityTypes'
import { PersonFields } from './PartyFields'
import type { PolicyholderDraft } from './policyDraft'

// A policyholder is an entity, so it can be on many policies.
// Pick one (or create / edit it: saved straight away to the entity), then tick which of its addresses apply to this policy.
// The excess stays on the policy (Excesses step).
export function PolicyholderPicker({ value, onChange, excludeIds }: {
  value: PolicyholderDraft
  onChange: (value: PolicyholderDraft) => void
  excludeIds: string[]
}) {
  const policyholders = useAtomValue(policyholdersAtom)
  const refreshList = useSetAtom(policyholdersAtom)
  const [form, setForm] = useState<EntityForm | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const entity = policyholders.find((e) => e.id === value.entityId)
  const isNew = !value.entityId

  const save = async () => {
    if (!form) return
    if (form.entityType === 'Organisation' && !form.name?.trim()) return setError('Organisation name is required')
    if (form.entityType === 'Person' && !form.lastName?.trim()) return setError('Last name is required')
    setSaving(true)
    setError(null)
    try {
      const saved = isNew ? await createEntity(form) : await updateEntity(value.entityId, form)
      refreshList()
      onChange(selectAfterSave(value, saved, entity?.addresses.map((a) => a.id) ?? []))
      setForm(null)
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Could not save the policyholder')
    } finally {
      setSaving(false)
    }
  }

  if (form) {
    const set = (patch: Partial<EntityForm>) => setForm({ ...form, ...patch })
    return (
      <div className="new-entity">
        <h4>{isNew ? 'New policyholder' : `Edit ${entity?.name}`} <i className="hint">saved to the policyholder, so every policy they are on sees it</i></h4>
        {isNew && <Segmented value={form.entityType} options={['Person', 'Organisation'] as const} onChange={(entityType) => set({ entityType })} />}
        {form.entityType === 'Person'
          ? <PersonFields value={form} onChange={setForm} />
          : <OrganisationFields name={form.name} phone={form.phone} email={form.email} addresses={form.addresses} onChange={set} />}
        <div className="row actions">
          <button className="btn primary" disabled={saving} onClick={save}>{saving ? 'Saving…' : 'Save policyholder'}</button>
          <button className="btn" disabled={saving} onClick={() => { setForm(null); setError(null) }}>Cancel</button>
          {error && <span className="error">{error}</span>}
        </div>
      </div>
    )
  }

  const options = policyholders
    .filter((e) => e.id === value.entityId || !excludeIds.includes(e.id))
    .map((e) => ({ value: e.id, label: `${e.name} (${e.entityType})` }))

  const pick = (entityId: string) => {
    const picked = policyholders.find((e) => e.id === entityId)
    // A newly picked policyholder starts with all its current addresses (no end date) ticked.
    const current = picked?.addresses.filter((a) => !a.endDate || a.endDate >= today()).map((a) => a.id) ?? []
    onChange({ ...value, entityId, name: picked?.name ?? '', addressIds: current })
  }

  const toggle = (addressId: string, on: boolean) =>
    onChange({ ...value, addressIds: on ? [...value.addressIds, addressId] : value.addressIds.filter((id) => id !== addressId) })

  return (
    <>
      <div className="row picker">
        <SelectField label="Policyholder" required value={value.entityId} onChange={pick} options={options} />
        <button className="btn" onClick={() => setForm(newEntityForm('Person', 'Policyholder'))}>＋ Create new policyholder</button>
        {entity && <button className="btn" onClick={() => setForm(entityToForm(entity))}>Edit details</button>}
      </div>

      {entity && (
        <>
          <p className="muted small">
            {[entity.entityType, entity.phone, entity.email].filter(Boolean).join(' · ')}
            {entity.vulnerability && <span className="tag danger">Vulnerable</span>}
          </p>
          <p className="label">Addresses on this policy</p>
          {entity.addresses.length === 0 && <p className="muted">No addresses – use Edit details to add one.</p>}
          <div className="stack">
            {entity.addresses.map((a) => (
              <Checkbox key={a.id} label={<AddressLine address={a} />} checked={value.addressIds.includes(a.id)} onChange={(on) => toggle(a.id, on)} />
            ))}
          </div>
        </>
      )}
    </>
  )
}

const today = () => new Date().toISOString().slice(0, 10)

// After saving: keep the ticked addresses that still exist, and tick the ones that were just added.
function selectAfterSave(value: PolicyholderDraft, saved: SavedEntity, addressIdsBefore: string[]): PolicyholderDraft {
  const savedIds = saved.addresses.map((a) => a.id)
  const added = savedIds.filter((id) => !addressIdsBefore.includes(id))
  const kept = value.addressIds.filter((id) => savedIds.includes(id))
  return { ...value, entityId: saved.id, name: saved.name, addressIds: [...kept, ...added] }
}
