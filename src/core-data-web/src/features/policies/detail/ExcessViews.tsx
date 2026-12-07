import { formatMoney } from '../../../shared/format'
import { effectiveExcess, type EffectivePart } from '../excess'
import { excessCategories } from '../policyLookups'
import type { Excess } from '../policyTypes'

// Table: category, compulsory, voluntary, total. Overridden values are tagged.
export function ExcessTable({ policyExcess, override, currency }: { policyExcess: Excess; override: Excess | null; currency: string }) {
  const effective = effectiveExcess(policyExcess, override)
  const cell = (part: EffectivePart) => (
    <>{formatMoney(part.value, currency) || '–'} {part.overridden && <span className="tag override">override</span>}</>
  )

  return (
    <table className="plain">
      <thead><tr><th>Category</th><th>Compulsory</th><th>Voluntary</th><th>Total</th></tr></thead>
      <tbody>
        {excessCategories.map(({ key, label }) => (
          <tr key={key}>
            <td>{label}</td>
            <td>{cell(effective[key].compulsory)}</td>
            <td>{cell(effective[key].voluntary)}</td>
            <td><strong>{formatMoney(effective[key].total, currency) || '–'}</strong></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

// Compact 3×2 boxes, shown inside each person's section.
export function ExcessGrid({ policyExcess, override, currency }: { policyExcess: Excess; override: Excess | null; currency: string }) {
  const effective = effectiveExcess(policyExcess, override)
  const part = (p: EffectivePart) => `${formatMoney(p.value, currency) || '–'}${p.overridden ? '*' : ''}`

  return (
    <>
      <div className="excess-grid">
        {excessCategories.map(({ key, label }) => (
          <div key={key}>
            {label} {effective[key].overridden && <span className="tag override">override</span>}
            <b>{formatMoney(effective[key].total, currency) || '–'}</b>
            Compulsory {part(effective[key].compulsory)} · Voluntary {part(effective[key].voluntary)}
          </div>
        ))}
      </div>
      {excessCategories.some(({ key }) => effective[key].overridden) && <p className="muted small">* overridden value</p>}
    </>
  )
}
