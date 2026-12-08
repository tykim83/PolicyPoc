import { useAtomValue, useSetAtom } from 'jotai'
import { useState } from 'react'
import { ApiError } from '../../shared/http'
import { SelectField } from '../../shared/ui/fields'
import { OrganisationFields } from '../../shared/ui/OrganisationFields'
import { AddressesView } from '../../shared/ui/AddressViews'
import { createEntity } from './entityApi'
import { entityListAtoms } from './entityAtoms'
import { entityRoleLabels, newEntityForm, type EntityForm, type EntityRole } from './entityTypes'

// Pick an existing organisation (insurer, broker, re-insurer, captive), or create a new one on the spot (POST /api/v1/entities).
// A created entity is saved straight away and selected.
export function EntityPicker({ role, value, onChange, excludeIds = [], required = true }: {
  role: EntityRole
  required?: boolean
  value: string
  onChange: (id: string) => void
  excludeIds?: string[]
}) {
  const entities = useAtomValue(entityListAtoms[role])
  const refreshList = useSetAtom(entityListAtoms[role])
  const [draft, setDraft] = useState<EntityForm | null>(null)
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
          email={draft.email}
          addresses={draft.addresses}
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
        <button className="btn" onClick={() => setDraft(newEntityForm('Organisation', role))}>
          ＋ Create new {label}
        </button>
      </div>
      {selected && (
        <div className="muted small">
          {selected.phone && <p>{selected.phone}</p>}
          <AddressesView addresses={selected.addresses} />
        </div>
      )}
    </>
  )
}
