import { Checkbox, TextField } from '../../../../shared/ui/fields'
import { removeAt, replaceAt } from '../../../../shared/lists'
import type { Driver } from '../../policyTypes'
import { PersonFields } from '../PartyFields'
import { newDriver, newPolicyholder, type PolicyholderDraft } from '../policyDraft'
import { PolicyholderPicker } from '../PolicyholderPicker'
import { useDraft } from '../wizardAtoms'

export function PeopleStep() {
  const { draft, update } = useDraft()

  const setHolder = (i: number, holder: PolicyholderDraft) => update({ policyholders: replaceAt(draft.policyholders, i, holder) })
  const setDriver = (i: number, driver: Driver) => update({ drivers: replaceAt(draft.drivers, i, driver) })

  return (
    <>
      <h3>Policyholders <i className="hint">who the policy covers – not the client</i></h3>
      {draft.policyholders.map((holder, i) => (
        <div className="card" key={holder.entityId || `new-${i}`}>
          <div className="card-head">
            <span>Policyholder {i + 1} {i === 0 && <span className="tag">Main policyholder</span>}</span>
            {i > 0 && (
              <button className="btn small danger" onClick={() => update({ policyholders: removeAt(draft.policyholders, i) })}>Remove</button>
            )}
          </div>
          <PolicyholderPicker
            value={holder}
            onChange={(v) => setHolder(i, v)}
            excludeIds={draft.policyholders.map((h) => h.entityId).filter(Boolean)}
          />
        </div>
      ))}
      <button className="btn" onClick={() => update({ policyholders: [...draft.policyholders, newPolicyholder()] })}>
        ＋ Add additional policyholder
      </button>

      <h3>Named drivers</h3>
      {draft.drivers.length === 0 && <p className="muted">No named drivers.</p>}
      {draft.drivers.map((driver, i) => (
        <div className="card" key={i}>
          <div className="card-head">
            <span>Named driver {i + 1}</span>
            <button className="btn small danger" onClick={() => update({ drivers: removeAt(draft.drivers, i) })}>Remove</button>
          </div>
          <div className="grid">
            <TextField label="Date cover started" required type="date" value={driver.startDate} onChange={(startDate) => setDriver(i, { ...driver, startDate })} />
            <TextField label="Date cover ended" type="date" value={driver.endDate} onChange={(endDate) => setDriver(i, { ...driver, endDate })} />
          </div>
          <PersonFields value={driver} onChange={(v) => setDriver(i, v)} />
        </div>
      ))}
      <div className="row">
        <button className="btn" onClick={() => update({ drivers: [...draft.drivers, newDriver(draft.startDate)] })}>＋ Add named driver</button>
        <Checkbox
          label="Any driver – Unnamed"
          checked={draft.anyDriverUnnamed.enabled}
          onChange={(enabled) => update({ anyDriverUnnamed: { ...draft.anyDriverUnnamed, enabled } })}
        />
      </div>
    </>
  )
}
