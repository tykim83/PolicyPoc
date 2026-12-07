import { personName } from '../../../../shared/format'
import { Checkbox, YesNoField } from '../../../../shared/ui/fields'
import { Info } from '../../../../shared/ui/layout'
import { replaceAt } from '../../../../shared/lists'
import type { Excess } from '../../policyTypes'
import { ExcessEditor } from '../ExcessEditor'
import type { PolicyDraft } from '../policyDraft'
import { useDraft } from '../wizardAtoms'

// A person whose excess can be overridden, with a way to read and write their override.
type Party = { key: string; label: string; role: string; override: Excess | null; set: (o: Excess | null) => Partial<PolicyDraft> }

function overrideParties(d: PolicyDraft): Party[] {
  const holders: Party[] = d.policyholders.map((h, i) => ({
        key: `ph-${i}`,
        label: (h.type === 'Organisation' ? h.name : personName(h)) || `Policyholder ${i + 1}`,
        role: i === 0 ? 'Main policyholder' : 'Policyholder',
        override: h.excessOverride,
        set: (o) => ({ policyholders: replaceAt(d.policyholders, i, { ...h, excessOverride: o }) }),
      }))

  const drivers: Party[] = d.drivers.map((x, i) => ({
    key: `drv-${i}`,
    label: personName(x) || `Driver ${i + 1}`,
    role: 'Named driver',
    override: x.excessOverride,
    set: (o) => ({ drivers: replaceAt(d.drivers, i, { ...x, excessOverride: o }) }),
  }))

  const anyDriver: Party[] = d.anyDriverUnnamed.enabled
    ? [{
        key: 'any',
        label: 'Any driver – Unnamed',
        role: 'Driver',
        override: d.anyDriverUnnamed.excessOverride,
        set: (o) => ({ anyDriverUnnamed: { ...d.anyDriverUnnamed, excessOverride: o } }),
      }]
    : []

  return [...holders, ...drivers, ...anyDriver]
}

export function ExcessesStep() {
  const { draft, update } = useDraft()
  const parties = overrideParties(draft)
  const selected = parties.filter((p) => p.override)

  return (
    <>
      <h3>Policy excess <i className="hint">applies to everyone on the policy · total = compulsory + voluntary</i></h3>
      <ExcessEditor value={draft.excess} onChange={(excess) => update({ excess })} currency={draft.currency || 'GBP'} />

      <h3>Overrides</h3>
      <div className="grid">
        <YesNoField
          label="Do different excesses apply to specific policyholders or drivers?"
          wide
          value={draft.overridesApply}
          onChange={(overridesApply) => update({ overridesApply })}
        />
      </div>

      {draft.overridesApply && (
        <>
          <p className="label">Apply to</p>
          {parties.length === 0 && <p className="muted">Add policyholders or drivers first.</p>}
          <div className="chips">
            {parties.map((p) => (
              <Checkbox
                key={p.key}
                label={<>{p.label} <span className="muted">({p.role})</span></>}
                checked={!!p.override}
                onChange={(on) => update(p.set(on ? {} : null))}
              />
            ))}
          </div>

          {selected.length > 0 && <Info>Leave a box empty to keep the policy value.</Info>}
          {selected.map((p) => (
            <div className="card" key={p.key}>
              <div className="card-head"><span>{p.label} <span className="tag">{p.role}</span></span></div>
              <ExcessEditor
                value={p.override ?? {}}
                onChange={(o) => update(p.set(o))}
                policyExcess={draft.excess}
                currency={draft.currency || 'GBP'}
              />
            </div>
          ))}
        </>
      )}
    </>
  )
}
