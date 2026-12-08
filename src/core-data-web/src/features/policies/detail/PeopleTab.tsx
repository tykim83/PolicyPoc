import { formatDate, personName } from '../../../shared/format'
import { AddressesView } from '../../../shared/ui/AddressViews'
import { Accordion, Empty, KeyValues, Panel } from '../../../shared/ui/layout'
import { vulnerabilityAdaptations, labelOf } from '../../../shared/constants/picklists'
import type { Excess, Person, PolicyDetail } from '../policyTypes'
import { ExcessGrid } from './ExcessViews'

export function PeopleTab({ policy: p }: { policy: PolicyDetail }) {
  const excess = (override: Excess | null) => <ExcessGrid policyExcess={p.excess} override={override} currency={p.currency ?? 'GBP'} />

  return (
    <>
      <Panel title="Policyholders">
        {p.policyholders.length === 0 ? (
          <Empty>No policyholders</Empty>
        ) : (
          p.policyholders.map((h, i) => (
            <Accordion
              key={h.entityId}
              open={i === 0}
              title={h.name}
              tags={[h.isLead ? 'Main policyholder' : 'Policyholder', h.entityType ?? 'Not found']}
            >
              {h.entityType === 'Person' ? (
                <PersonDetails person={h} />
              ) : (
                <KeyValues items={[['Organisation name', h.name], ['Contact number', h.phone], ['Email address', h.email]]} />
              )}
              <h4>Addresses on this policy</h4>
              <AddressesView addresses={h.addresses} empty="No addresses selected" />
              <h4>Excesses</h4>
              {excess(h.excessOverride)}
            </Accordion>
          ))
        )}
      </Panel>

      <Panel title="Drivers">
        {p.drivers.length === 0 && !p.anyDriverUnnamed.enabled && <Empty>No drivers</Empty>}
        {p.drivers.map((d) => (
          <Accordion key={d.id} title={personName(d)} tags={['Named driver']}>
            <KeyValues items={[['Date cover started', formatDate(d.startDate)], ['Date cover ended', formatDate(d.endDate)]]} />
            <PersonDetails person={d} />
            <h4>Addresses</h4>
            <AddressesView addresses={d.addresses} />
            <h4>Excesses</h4>
            {excess(d.excessOverride)}
          </Accordion>
        ))}
        {p.anyDriverUnnamed.enabled && (
          <Accordion title="Any driver – Unnamed" tags={['Driver']}>
            <h4>Excesses</h4>
            {excess(p.anyDriverUnnamed.excessOverride)}
          </Accordion>
        )}
      </Panel>
    </>
  )
}

function PersonDetails({ person }: { person: Person }) {
  const vulnerability = person.vulnerability
  return (
    <>
      <KeyValues items={[
        ['Title', person.title],
        ['First name', person.firstName],
        ['Middle name', person.middleName],
        ['Last name', person.lastName],
        ['Date of birth', formatDate(person.dateOfBirth)],
        ['Email address', person.email],
      ]} />
      <details className="show-more">
        <summary>Show more</summary>
        <KeyValues items={[
          ['Contact number', person.phone],
          ['Vulnerable customer', vulnerability ? 'Yes' : 'No'],
          ...(vulnerability
            ? [['Adaptation', vulnerability.adaptation === 'OtherRequirements' ? vulnerability.other : labelOf(vulnerabilityAdaptations, vulnerability.adaptation)] as [string, string | null]]
            : []),
        ]} />
      </details>
    </>
  )
}
