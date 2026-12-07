import { TextField, YesNoField } from '../../../../shared/ui/fields'
import { removeAt, replaceAt } from '../../../../shared/lists'
import type { Vehicle } from '../../policyTypes'
import { newVehicle } from '../policyDraft'
import { useDraft } from '../wizardAtoms'

export function VehiclesStep() {
  const { draft, update } = useDraft()
  const setVehicle = (i: number, patch: Partial<Vehicle>) =>
    update({ vehicles: replaceAt(draft.vehicles, i, { ...draft.vehicles[i], ...patch }) })

  return (
    <>
      <h3>Policy vehicles <i className="hint">optional</i></h3>
      {draft.vehicles.length === 0 && <p className="muted">No vehicles.</p>}
      {draft.vehicles.map((v, i) => (
        <div className="card" key={i}>
          <div className="card-head">
            <span>Vehicle {i + 1}</span>
            <button className="btn small danger" onClick={() => update({ vehicles: removeAt(draft.vehicles, i) })}>Remove</button>
          </div>
          <div className="grid">
            <TextField
              label="Vehicle registration"
              required
              value={v.registration}
              placeholder="e.g. AB12CDE"
              onChange={(registration) => setVehicle(i, { registration: registration.toUpperCase() })}
            />
            <YesNoField label="Has modifications" value={v.hasModifications} onChange={(hasModifications) => setVehicle(i, { hasModifications })} />
            <TextField label="Vehicle make" value={v.make} onChange={(make) => setVehicle(i, { make })} />
            <TextField label="Vehicle model" value={v.model} onChange={(model) => setVehicle(i, { model })} />
            <TextField label="Date cover started" type="date" value={v.startDate} onChange={(startDate) => setVehicle(i, { startDate })} />
            <TextField label="Date cover ended" type="date" value={v.endDate} onChange={(endDate) => setVehicle(i, { endDate })} />
          </div>
        </div>
      ))}
      <button className="btn" onClick={() => update({ vehicles: [...draft.vehicles, newVehicle(draft.startDate)] })}>＋ Add vehicle</button>
    </>
  )
}
