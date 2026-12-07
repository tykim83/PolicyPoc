import type { ReactNode } from 'react'
import { formatAddress, formatDate, personName } from '../../../shared/format'
import { Empty, KeyValues, Panel } from '../../../shared/ui/layout'
import { adaptations, labelOf } from '../policyLookups'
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
              key={h.id}
              open={i === 0}
              title={h.type === 'Organisation' ? h.name : personName(h)}
              tags={[h.isLead ? 'Main policyholder' : 'Policyholder', h.type]}
            >
              {h.type === 'Organisation' ? (
                <KeyValues items={[['Organisation name', h.name], ['Contact number', h.phone], ['Address', formatAddress(h.address)]]} />
              ) : (
                <PersonDetails person={h} />
              )}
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
          ['Address', formatAddress(person.address)],
          ['Vulnerable customer', vulnerability ? 'Yes' : 'No'],
          ...(vulnerability
            ? [['Adaptation', vulnerability.adaptation === 'OtherRequirements' ? vulnerability.other : labelOf(adaptations, vulnerability.adaptation)] as [string, string | null]]
            : []),
        ]} />
      </details>
    </>
  )
}

function Accordion({ title, tags, open, children }: { title: string | null; tags: string[]; open?: boolean; children: ReactNode }) {
  return (
    <details className="accordion" open={open}>
      <summary>
        {title || 'N/A'} {tags.map((t) => <span key={t} className="tag">{t}</span>)}
      </summary>
      <div className="accordion-body">{children}</div>
    </details>
  )
}
