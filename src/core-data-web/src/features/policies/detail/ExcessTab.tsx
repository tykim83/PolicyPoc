import { personName } from '../../../shared/format'
import { Empty, Panel } from '../../../shared/ui/layout'
import { hasAnyValue } from '../excess'
import type { Excess, PolicyDetail } from '../policyTypes'
import { ExcessTable } from './ExcessViews'

export function ExcessTab({ policy: p }: { policy: PolicyDetail }) {
  const currency = p.currency ?? 'GBP'
  const overrides: { label: string; role: string; override: Excess | null }[] = [
    ...p.policyholders.map((h, i) => ({ label: h.type === 'Organisation' ? h.name ?? '' : personName(h), role: i === 0 ? 'Main policyholder' : 'Policyholder', override: h.excessOverride })),
    ...p.drivers.map((d) => ({ label: personName(d), role: 'Named driver', override: d.excessOverride })),
    ...(p.anyDriverUnnamed.enabled ? [{ label: 'Any driver – Unnamed', role: 'Driver', override: p.anyDriverUnnamed.excessOverride }] : []),
  ].filter((x) => hasAnyValue(x.override))

  return (
    <>
      <Panel title={<>Policy excess <i className="hint">applies to everyone unless overridden</i></>}>
        <ExcessTable policyExcess={p.excess} override={null} currency={currency} />
      </Panel>

      {overrides.length === 0 && (
        <Panel title="Overrides"><Empty>No overrides – the policy excess applies to everyone.</Empty></Panel>
      )}
      {overrides.map((x) => (
        <Panel key={x.label + x.role} title={<>{x.label} <span className="tag">{x.role}</span> <span className="tag override">override</span></>}>
          <ExcessTable policyExcess={p.excess} override={x.override} currency={currency} />
        </Panel>
      ))}
    </>
  )
}
