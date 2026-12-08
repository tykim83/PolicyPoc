import { NumberField, SelectField, TextField, YesNoField } from '../../../../shared/ui/fields'
import { removeAt, replaceAt } from '../../../../shared/lists'
import { fuelTypes, securityDevices, vehicleTypes } from '../../../../shared/constants/picklists'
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
      {draft.vehicles.map((v, i) => {
        const set = (patch: Partial<Vehicle>) => setVehicle(i, patch)
        return (
          <div className="card" key={v.id || i}>
            <div className="card-head">
              <span>Vehicle {i + 1}</span>
              <button className="btn small danger" onClick={() => update({ vehicles: removeAt(draft.vehicles, i) })}>Remove</button>
            </div>

            <div className="grid three">
              <TextField
                label="Vehicle registration"
                required
                value={v.registration}
                placeholder="e.g. AB12CDE"
                onChange={(registration) => set({ registration: registration.toUpperCase() })}
              />
              <TextField label="Registration date" type="date" value={v.registrationDate} onChange={(registrationDate) => set({ registrationDate })} />
              <TextField label="Registered owner" value={v.registeredOwner} onChange={(registeredOwner) => set({ registeredOwner })} />
              <SelectField label="Vehicle type" value={v.vehicleType} options={vehicleTypes} onChange={(vehicleType) => set({ vehicleType })} />
              <TextField label="Vehicle make" value={v.make} onChange={(make) => set({ make })} />
              <TextField label="Vehicle model" value={v.model} onChange={(model) => set({ model })} />
              <SelectField label="Fuel type" value={v.fuel} options={fuelTypes} onChange={(fuel) => set({ fuel })} />
              <NumberField label="Vehicle value" value={v.value} onChange={(value) => set({ value })} />
              <NumberField label="Annual mileage" value={v.annualMileage} onChange={(annualMileage) => set({ annualMileage })} />
              <NumberField label="Current mileage" value={v.currentMileage} onChange={(currentMileage) => set({ currentMileage })} />
              <SelectField label="Security device" value={v.securityDevice} options={securityDevices} blank="None" onChange={(securityDevice) => set({ securityDevice })} />
              <YesNoField label="Tracking device fitted" value={v.trackingFitted} onChange={(trackingFitted) => set({ trackingFitted })} />
              <YesNoField label="Garaged overnight" value={v.garagedOvernight} onChange={(garagedOvernight) => set({ garagedOvernight })} />
              <YesNoField label="Left-hand drive" value={v.leftHandDrive} onChange={(leftHandDrive) => set({ leftHandDrive })} />
              <YesNoField label="Trailer attached" value={v.trailerAttached} onChange={(trailerAttached) => set({ trailerAttached })} />
              <YesNoField label="Hazardous goods carried" value={v.hazardousGoods} onChange={(hazardousGoods) => set({ hazardousGoods })} />
              <YesNoField label="Carries signage" value={v.carriesSignage} onChange={(carriesSignage) => set({ carriesSignage })} />
              <TextField label="Date cover started" type="date" value={v.startDate} onChange={(startDate) => set({ startDate })} />
              <TextField label="Date cover ended" type="date" value={v.endDate} onChange={(endDate) => set({ endDate })} />
            </div>

            <div className="grid">
              <TextField label="Modifications" wide value={v.modifications} placeholder="None" onChange={(modifications) => set({ modifications })} />
              <TextField label="Notes" wide value={v.notes} onChange={(notes) => set({ notes })} />
            </div>
          </div>
        )
      })}
      <button className="btn" onClick={() => update({ vehicles: [...draft.vehicles, newVehicle(draft.startDate)] })}>＋ Add vehicle</button>
    </>
  )
}
