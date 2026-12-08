import { useAtomValue } from 'jotai'
import { formatAddress, formatDateTime, formatMoney } from '../../../shared/format'
import { KeyValues, Panel } from '../../../shared/ui/layout'
import { clientsAtom } from '../../clients/clientAtoms'
import { clientTypeLabels } from '../../clients/clientTypes'
import { brokersAtom, captivesAtom, insurersAtom, reInsurersAtom } from '../../entities/entityAtoms'
import type { Entity } from '../../entities/entityTypes'
import { coverTypes, labelOf } from '../policyLookups'
import type { PolicyDetail } from '../policyTypes'

const yesNo = (value: boolean) => (value ? 'Yes' : 'No')

export function DetailsTab({ policy: p }: { policy: PolicyDetail }) {
  const clients = useAtomValue(clientsAtom)
  const insurers = useAtomValue(insurersAtom)
  const brokers = useAtomValue(brokersAtom)
  const reInsurers = useAtomValue(reInsurersAtom)
  const captives = useAtomValue(captivesAtom)
  const client = clients.find((c) => c.id === p.client.clientId)
  const clientType = client ? clientTypeLabels[client.clientType] : ''
  const money = (value: number | null) => formatMoney(value, p.currency ?? 'GBP')

  // Contact details come from the Entity master record; the policy only keeps id + name.
  const party = (ref: { entityId: string; name: string }, list: Entity[]) => {
    const entity = list.find((e) => e.id === ref.entityId)
    return KeyValueParty(ref.name, entity?.phone, formatAddress(entity?.address))
  }

  return (
    <>
      <Panel title="Client information">
        <KeyValues items={[['Client', p.client.name], ['Client type', clientType], ['Scheme', p.scheme.name]]} />
      </Panel>

      <Panel title="Policy details">
        <KeyValues items={[
          ['Policy type', p.policyType],
          ['Policy number', p.policyNumber],
          ['Cover type', labelOf(coverTypes, p.coverType)],
          ...(p.policyType === 'Fleet' ? [['Year of account', p.yearOfAccount] as [string, number | null]] : []),
          ['Start', formatDateTime(p.startDate)],
          ['End', formatDateTime(p.endDate)],
          ['Cancelled', p.cancelled ? 'Yes' : 'No'],
          ['Policy cancelled date', formatDateTime(p.cancelledDate)],
          ['Class of business', p.classOfBusiness],
          ['Sub class of business', p.subClassOfBusiness],
          ['Type of insurer', p.typeOfInsurer ? (clientTypeLabels as Record<string, string>)[p.typeOfInsurer] ?? p.typeOfInsurer : ''],
          ['Deductible', formatMoney(p.deductible, p.currency ?? 'GBP')],
          ['Currency', p.currency],
          ['Policy reference', p.policyRef],
          ['Contract name', p.contractName],
          ['Policy name', p.policyName],
        ]} />
      </Panel>

      <Panel title="Claims handling">
        <KeyValues items={[
          ['Jurisdiction', p.jurisdiction],
          ['Region', p.region],
          ['Policy trigger date', p.policyTriggerDate],
          ['Vehicle use', p.vehicleUse],
          ['Uninsured loss recovery', yesNo(p.uninsuredLossRecovery)],
        ]} />
      </Panel>

      <Panel title="Financial">
        <KeyValues items={[
          ['Aggregate', money(p.aggregate)],
          ['Imprest', yesNo(p.imprest)],
          ...(p.imprest ? [['Imprest transaction limit', money(p.imprestTransactionLimit)] as [string, string]] : []),
          ['Associated refund account', yesNo(p.associatedRefundAccount)],
          ...(p.associatedRefundAccount ? [['Non ranking excess', money(p.nonRankingExcess)] as [string, string]] : []),
        ]} />
      </Panel>

      <Panel title="Insurer">
        {p.insurer ? party(p.insurer, insurers) : KeyValueParty(`${p.client.name} (client)`, null, '')}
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

function KeyValueParty(name: string, phone: string | null | undefined, address: string) {
  return <KeyValues items={[['Organisation name', name], ['Contact number', phone], ['Address', address]]} />
}
