import { emptyAddress, type Address } from '../types'
import { TextField } from './fields'

// Organisation fields: used for organisation policyholders and for new insurers / brokers.
export function OrganisationFields({ name, phone, address, onChange }: {
  name: string | null
  phone: string | null
  address: Address | null
  onChange: (patch: { name?: string; phone?: string; address?: Address }) => void
}) {
  return (
    <>
      <div className="grid">
        <TextField label="Organisation name" required value={name} onChange={(v) => onChange({ name: v })} />
        <TextField label="Contact number" type="tel" value={phone} onChange={(v) => onChange({ phone: v })} />
      </div>
      <AddressFields value={address} onChange={(v) => onChange({ address: v })} />
    </>
  )
}

// Entered manually (the mockup's postcode lookup is fake, so it is left out).
export function AddressFields({ value, onChange }: { value: Address | null; onChange: (value: Address) => void }) {
  const address = value ?? emptyAddress()
  const set = (patch: Partial<Address>) => onChange({ ...address, ...patch })

  return (
    <>
      <h4>Address</h4>
      <div className="grid three">
        <TextField label="Address line 1" value={address.line1} onChange={(line1) => set({ line1 })} />
        <TextField label="Address line 2" value={address.line2} onChange={(line2) => set({ line2 })} />
        <TextField label="Address line 3" value={address.line3} onChange={(line3) => set({ line3 })} />
        <TextField label="Town" value={address.town} onChange={(town) => set({ town })} />
        <TextField label="County" value={address.county} onChange={(county) => set({ county })} />
        <TextField label="Postcode" value={address.postcode} onChange={(postcode) => set({ postcode })} />
      </div>
    </>
  )
}
