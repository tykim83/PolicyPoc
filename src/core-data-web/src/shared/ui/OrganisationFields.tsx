import type { Address } from '../types'
import { AddressListFields } from './AddressFields'
import { TextField } from './fields'

// Organisation fields: used for organisation policyholders and for new insurers / brokers.
export function OrganisationFields({ name, phone, email, addresses, onChange }: {
  name: string | null
  phone: string | null
  email: string | null
  addresses: Address[]
  onChange: (patch: { name?: string; phone?: string; email?: string; addresses?: Address[] }) => void
}) {
  return (
    <>
      <div className="grid three">
        <TextField label="Organisation name" required value={name} onChange={(v) => onChange({ name: v })} />
        <TextField label="Contact number" type="tel" value={phone} onChange={(v) => onChange({ phone: v })} />
        <TextField label="Email" type="email" value={email} onChange={(v) => onChange({ email: v })} />
      </div>
      <AddressListFields value={addresses} onChange={(v) => onChange({ addresses: v })} />
    </>
  )
}
