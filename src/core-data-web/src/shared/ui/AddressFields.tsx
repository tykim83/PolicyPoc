import { removeAt, replaceAt } from '../lists'
import { addressLocationTypes, regions } from '../constants/picklists'
import { emptyAddress, type Address } from '../types'
import { SelectField, TextField } from './fields'

// Edit a list of addresses (entered manually: the mockup's postcode lookup is fake, so it is left out).
export function AddressListFields({ value, onChange }: { value: Address[]; onChange: (value: Address[]) => void }) {
  return (
    <>
      <h4>Addresses</h4>
      {value.length === 0 && <p className="muted">No addresses.</p>}
      {value.map((address, i) => (
        <div className="address-card" key={address.id || i}>
          <div className="card-head">
            <span>Address {i + 1}</span>
            <button className="btn small danger" onClick={() => onChange(removeAt(value, i))}>Remove</button>
          </div>
          <AddressFields value={address} onChange={(a) => onChange(replaceAt(value, i, a))} />
        </div>
      ))}
      <button className="btn" onClick={() => onChange([...value, emptyAddress()])}>＋ Add address</button>
    </>
  )
}

function AddressFields({ value, onChange }: { value: Address; onChange: (value: Address) => void }) {
  const set = (patch: Partial<Address>) => onChange({ ...value, ...patch })

  return (
    <div className="grid three">
      <SelectField label="Location type" value={value.locationType} onChange={(locationType) => set({ locationType })} options={addressLocationTypes} />
      <SelectField label="Region" value={value.region} onChange={(region) => set({ region })} options={regions} />
      <div className="pair even">
        <TextField label="Start date" type="date" value={value.startDate} onChange={(startDate) => set({ startDate })} />
        <TextField label="End date" type="date" value={value.endDate} onChange={(endDate) => set({ endDate })} />
      </div>
      <TextField label="Address line 1" value={value.line1} onChange={(line1) => set({ line1 })} />
      <TextField label="Address line 2" value={value.line2} onChange={(line2) => set({ line2 })} />
      <TextField label="Address line 3" value={value.line3} onChange={(line3) => set({ line3 })} />
      <TextField label="Town" value={value.town} onChange={(town) => set({ town })} />
      <TextField label="County" value={value.county} onChange={(county) => set({ county })} />
      <TextField label="Postcode" value={value.postcode} onChange={(postcode) => set({ postcode })} />
    </div>
  )
}
