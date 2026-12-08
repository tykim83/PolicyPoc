import { AddressListFields } from '../../../shared/ui/AddressFields'
import { Checkbox, SelectField, TextField } from '../../../shared/ui/fields'
import { vulnerabilityAdaptations, titles } from '../../../shared/constants/picklists'
import type { Person } from '../policyTypes'

// Person fields: used for person policyholders (the entity) and named drivers.
export function PersonFields<T extends Person>({ value, onChange }: { value: T; onChange: (value: T) => void }) {
  const set = (patch: Partial<Person>) => onChange({ ...value, ...patch })
  const vulnerable = value.vulnerability !== null

  return (
    <>
      <div className="grid three">
        <SelectField label="Title" value={value.title} onChange={(title) => set({ title })} options={titles} />
        <TextField label="First name" value={value.firstName} onChange={(firstName) => set({ firstName })} />
        <TextField label="Middle name" value={value.middleName} onChange={(middleName) => set({ middleName })} />
        <TextField label="Last name" required value={value.lastName} onChange={(lastName) => set({ lastName })} />
        <TextField label="Date of birth" type="date" value={value.dateOfBirth} onChange={(dateOfBirth) => set({ dateOfBirth })} />
        <TextField label="Email" type="email" value={value.email} onChange={(email) => set({ email })} />
        <TextField label="Contact number" type="tel" value={value.phone} onChange={(phone) => set({ phone })} />
      </div>

      <div className="stack">
        <Checkbox
          label="Vulnerable customer"
          checked={vulnerable}
          onChange={(on) => set({ vulnerability: on ? { adaptation: '', other: '' } : null })}
        />
        {value.vulnerability && (
          <div className="grid">
            <SelectField
              label="Adaptations"
              value={value.vulnerability.adaptation}
              onChange={(adaptation) => set({ vulnerability: { ...value.vulnerability!, adaptation } })}
              options={vulnerabilityAdaptations}
            />
            {value.vulnerability.adaptation === 'OtherRequirements' && (
              <TextField
                label="Other requirement(s)"
                value={value.vulnerability.other}
                onChange={(other) => set({ vulnerability: { ...value.vulnerability!, other } })}
              />
            )}
          </div>
        )}
      </div>

      <AddressListFields value={value.addresses} onChange={(addresses) => set({ addresses })} />
    </>
  )
}
