import type { ReactNode } from 'react'

// Outlined inputs with the label sitting on the border (same look as ClaimPilot).

type Option = string | { value: string; label: string }

type FieldProps = { label: string; required?: boolean; hint?: string; wide?: boolean }

function Field({ label, required, hint, wide, children }: FieldProps & { children: ReactNode }) {
  return (
    <label className={`field${wide ? ' wide' : ''}`}>
      <span>
        {label}
        {required && <b className="req"> *</b>}
        {hint && <i className="hint"> {hint}</i>}
      </span>
      {children}
    </label>
  )
}

export function TextField(props: FieldProps & {
  value: string | null
  onChange?: (value: string) => void
  type?: 'text' | 'date' | 'time' | 'email' | 'tel'
  placeholder?: string
  readOnly?: boolean
}) {
  const { value, onChange, type = 'text', placeholder, readOnly } = props
  return (
    <Field {...props}>
      <input
        type={type}
        value={value ?? ''}
        placeholder={placeholder}
        readOnly={readOnly || !onChange}
        onChange={(e) => onChange?.(e.target.value)}
      />
    </Field>
  )
}

export function NumberField(props: FieldProps & { value: number | null; onChange: (value: number | null) => void; placeholder?: string }) {
  const { value, onChange, placeholder } = props
  return (
    <Field {...props}>
      <input
        type="number"
        min={0}
        value={value ?? ''}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))}
      />
    </Field>
  )
}

export function SelectField(props: FieldProps & {
  value: string | null
  onChange: (value: string) => void
  options: Option[]
  blank?: string | false
  disabled?: boolean
}) {
  const { value, onChange, options, blank = 'Select…', disabled } = props
  return (
    <Field {...props}>
      <select value={value ?? ''} disabled={disabled} onChange={(e) => onChange(e.target.value)}>
        {blank !== false && <option value="">{blank}</option>}
        {options.map((o) => {
          const { value: v, label } = typeof o === 'string' ? { value: o, label: o } : o
          return <option key={v} value={v}>{label}</option>
        })}
      </select>
    </Field>
  )
}

export function YesNoField(props: FieldProps & { value: boolean; onChange: (value: boolean) => void }) {
  return (
    <SelectField
      {...props}
      value={props.value ? 'Yes' : 'No'}
      onChange={(v) => props.onChange(v === 'Yes')}
      options={['Yes', 'No']}
      blank={false}
    />
  )
}

export function Checkbox({ label, checked, onChange }: { label: ReactNode; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="checkbox">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  )
}

// Two-option toggle, e.g. Person | Organisation.
export function Segmented<T extends string>({ value, options, onChange }: { value: T | ''; options: T[]; onChange: (value: T) => void }) {
  return (
    <div className="segmented">
      {options.map((o) => (
        <button type="button" key={o} className={o === value ? 'on' : ''} onClick={() => onChange(o)}>{o}</button>
      ))}
    </div>
  )
}
