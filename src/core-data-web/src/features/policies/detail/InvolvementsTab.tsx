import { useAtomValue } from 'jotai'
import { AddressesView } from '../../../shared/ui/AddressViews'
import { KeyValues, Panel } from '../../../shared/ui/layout'
import { brokersAtom, captivesAtom, insurersAtom, reInsurersAtom } from '../../entities/entityAtoms'
import type { Address } from '../../../shared/types'
import type { Entity } from '../../entities/entityTypes'
import type { PolicyDetail } from '../policyTypes'

export function InvolvementsTab({ policy: p }: { policy: PolicyDetail }) {
  const insurers = useAtomValue(insurersAtom)
  const brokers = useAtomValue(brokersAtom)
  const reInsurers = useAtomValue(reInsurersAtom)
  const captives = useAtomValue(captivesAtom)

  // Contact details come from the Entity master record; the policy only keeps id + name.
  const party = (ref: { entityId: string; name: string }, list: Entity[]) => {
    const entity = list.find((e) => e.id === ref.entityId)
    return KeyValueParty(ref.name, entity?.phone, entity?.addresses ?? [])
  }

  return (
    <>
      <Panel title="Insurer">
        {p.insurer ? party(p.insurer, insurers) : KeyValueParty(`${p.client.name} (client)`, null, [])}
      </Panel>

      <Panel title="Re-insurer">
        {p.reInsurer ? party(p.reInsurer, reInsurers) : <KeyValues items={[['Re-insurer', 'None']]} />}
      </Panel>

      <Panel title="Captive">
        {p.captive ? party(p.captive, captives) : <KeyValues items={[['Captive', 'None']]} />}
      </Panel>

      {p.brokers.length === 0 && <Panel title="Brokers"><KeyValues items={[['Brokers', 'None']]} /></Panel>}
      {p.brokers.map((b, i) => (
        <Panel key={b.entityId} title={p.brokers.length > 1 ? `Broker ${i + 1}` : 'Broker'}>
          {party(b, brokers)}
        </Panel>
      ))}
    </>
  )
}

function KeyValueParty(name: string, phone: string | null | undefined, addresses: Address[]) {
  return (
    <>
      <KeyValues items={[['Organisation name', name], ['Contact number', phone]]} />
      <h4>Addresses</h4>
      <AddressesView addresses={addresses} />
    </>
  )
}
