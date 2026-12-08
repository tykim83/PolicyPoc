import { useAtomValue, useSetAtom } from 'jotai'
import { useState } from 'react'
import { formatAddress } from '../../shared/format'
import { ApiError } from '../../shared/http'
import { emptyAddress } from '../../shared/types'
import { SelectField } from '../../shared/ui/fields'
import { OrganisationFields } from '../../shared/ui/OrganisationFields'
import { createEntity, type NewEntity } from './entityApi'
import { brokersAtom, captivesAtom, insurersAtom, reInsurersAtom } from './entityAtoms'
import { entityRoleLabels, type EntityRole } from './entityTypes'

const listAtoms = { Insurer: insurersAtom, Broker: brokersAtom, ReInsurer: reInsurersAtom, Captive: captivesAtom }

// Pick an existing entity (insurer, broker, re-insurer, captive), or create a new one on the spot (POST /api/v1/entities).
// A created entity is saved straight away and selected.
export function EntityPicker({ role, value, onChange, excludeIds = [], required = true }: {
  role: EntityRole
  required?: boolean
  value: string
  onChange: (id: string) => void
  excludeIds?: string[]
}) {
  const entities = useAtomValue(listAtoms[role])
  const refreshList = useSetAtom(listAtoms[role])
  const [draft, setDraft] = useState<NewEntity | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const selected = entities.find((e) => e.id === value)
  const options = entities.filter((e) => e.id === value || !excludeIds.includes(e.id))
  const label = entityRoleLabels[role].toLowerCase()

  const save = async () => {
    if (!draft?.name.trim()) return setError('Organisation name is required')
    setSaving(true)
    setError(null)
    try {
      const created = await createEntity(draft)
      refreshList()
      onChange(created.id)
      setDraft(null)
    } catch (e) {
      setError(e instanceof ApiError ? e.message : `Could not create the ${label}`)
    } finally {
      setSaving(false)
    }
  }

  if (draft) {
    return (
      <div className="new-entity">
        <h4>New {label}</h4>
        <OrganisationFields
          name={draft.name}
          phone={draft.phone}
          address={draft.address}
          onChange={(patch) => setDraft({ ...draft, ...patch })}
        />
        <div className="row actions">
          <button className="btn primary" disabled={saving} onClick={save}>{saving ? 'Saving…' : `Save ${label}`}</button>
          <button className="btn" disabled={saving} onClick={() => { setDraft(null); setError(null) }}>Cancel</button>
          {error && <span className="error">{error}</span>}
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="row picker">
        <SelectField
          label={entityRoleLabels[role]}
          required={required}
          value={value}
          onChange={onChange}
          options={options.map((e) => ({ value: e.id, label: e.name }))}
        />
        <button className="btn" onClick={() => setDraft({ name: '', phone: '', address: emptyAddress(), roles: [role] })}>
          ＋ Create new {label}
        </button>
      </div>
      {selected && (
        <p className="muted small">{[selected.phone, formatAddress(selected.address)].filter(Boolean).join(' · ')}</p>
      )}
    </>
  )
}
