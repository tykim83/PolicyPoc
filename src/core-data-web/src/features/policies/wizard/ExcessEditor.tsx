import { formatMoney } from '../../../shared/format'
import { effectiveExcess } from '../excess'
import { excessCategories } from '../policyLookups'
import type { Excess, ExcessAmount } from '../policyTypes'

// Table of the 6 categories × compulsory / voluntary, with the calculated total.
// For an override, `policyExcess` is the policy value shown as a hint in empty boxes.
export function ExcessEditor({ value, onChange, policyExcess, currency }: {
  value: Excess
  onChange: (value: Excess) => void
  policyExcess?: Excess
  currency: string
}) {
  const effective = effectiveExcess(policyExcess ?? value, policyExcess ? value : null)

  const setPart = (key: keyof Excess, part: keyof ExcessAmount, raw: string) => {
    const current = value[key] ?? { compulsory: null, voluntary: null }
    onChange({ ...value, [key]: { ...current, [part]: raw === '' ? null : Number(raw) } })
  }

  const hint = (key: keyof Excess, part: keyof ExcessAmount) => {
    const policyValue = policyExcess?.[key]?.[part]
    if (!policyExcess) return '£'
    return policyValue != null ? `${formatMoney(policyValue, currency)} (policy)` : 'policy'
  }

  return (
    <table className="excess-table">
      <thead>
        <tr><th>Category</th><th>Compulsory</th><th>Voluntary</th><th>Total</th></tr>
      </thead>
      <tbody>
        {excessCategories.map(({ key, label }) => (
          <tr key={key}>
            <td>{label}</td>
            {(['compulsory', 'voluntary'] as const).map((part) => (
              <td key={part}>
                <input
                  type="number"
                  min={0}
                  value={value[key]?.[part] ?? ''}
                  placeholder={hint(key, part)}
                  onChange={(e) => setPart(key, part, e.target.value)}
                />
              </td>
            ))}
            <td><strong>{formatMoney(effective[key].total, currency) || '–'}</strong></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
