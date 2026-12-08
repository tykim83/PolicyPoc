import { useAtomValue } from 'jotai'
import { formatDateTime } from '../../../shared/format'
import { KeyValues, Panel } from '../../../shared/ui/layout'
import { clientsAtom } from '../../clients/clientAtoms'
import { clientTypeLabels } from '../../clients/clientTypes'
import { coverTypes, labelOf } from '../../../shared/constants/picklists'
import type { PolicyDetail } from '../policyTypes'

const yesNo = (value: boolean) => (value ? 'Yes' : 'No')

export function DetailsTab({ policy: p }: { policy: PolicyDetail }) {
  const clients = useAtomValue(clientsAtom)
  const client = clients.find((c) => c.id === p.client.clientId)
  const clientType = client ? clientTypeLabels[client.clientType] : ''

  return (
    <>
      <Panel title="Policy details">
        <KeyValues items={[
          ['Policy type', p.policyType],
          ['Cover type', labelOf(coverTypes, p.coverType)],
          ['Class of business', p.classOfBusiness],
          ['Sub class of business', p.subClassOfBusiness],
          ['Policy number', p.policyNumber],
          ...(p.policyType === 'Fleet' ? [['Year of account', p.yearOfAccount] as [string, number | null]] : []),
          ['Start', formatDateTime(p.startDate)],
          ['End', formatDateTime(p.endDate)],
          ['Cancelled', p.cancelled ? 'Yes' : 'No'],
          ['Policy cancelled date', formatDateTime(p.cancelledDate)],
          ['Type of insurer', p.typeOfInsurer ? (clientTypeLabels as Record<string, string>)[p.typeOfInsurer] ?? p.typeOfInsurer : ''],
          ['Currency', p.currency],
          ['Policy reference', p.policyRef],
          ['Contract name', p.contractName],
          ['Policy name', p.policyName],
        ]} />
      </Panel>

      <Panel title="Client information">
        <KeyValues items={[['Client', p.client.name], ['Client type', clientType], ['Scheme', p.scheme.name]]} />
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
    </>
  )
}
