import { effectiveExcess, excessCategories, hasAnyValue } from '../../excess'
import { useAtomValue } from 'jotai'
import { formatDate, formatMoney, personName } from '../../../../shared/format'
import { KeyValues } from '../../../../shared/ui/layout'
import { clientTypeLabels } from '../../../clients/clientTypes'
import { brokersAtom, captivesAtom, insurersAtom, reInsurersAtom } from '../../../entities/entityAtoms'
import { coverTypes, labelOf } from '../../../../shared/constants/picklists'
import { isInsurerClient } from '../policyDraft'
import { useDraft, useDraftClient } from '../wizardAtoms'

const yesNo = (value: boolean) => (value ? 'Yes' : 'No')

export function ReviewStep() {
  const { draft: d } = useDraft()
  const client = useDraftClient()
  const insurers = useAtomValue(insurersAtom)
  const brokers = useAtomValue(brokersAtom)
  const reInsurers = useAtomValue(reInsurersAtom)
  const captives = useAtomValue(captivesAtom)

  const scheme = client?.schemes.find((s) => s.id === d.schemeId)
  const insurerName = isInsurerClient(client) ? `${client?.name} (client)` : insurers.find((e) => e.id === d.insurerId)?.name
  const brokerNames = d.brokerIds.map((id) => brokers.find((b) => b.id === id)?.name).filter(Boolean).join(', ')
  const money = (v: number | null) => formatMoney(v, d.currency || 'GBP')
  const dateTime = (date: string, time: string) => (date ? `${formatDate(date)} ${time}` : '')
  const policyExcess = effectiveExcess(d.excess, null)
  const overridden = [
    ...d.policyholders.filter((h) => hasAnyValue(h.excessOverride)).map((h) => h.name),
    ...d.drivers.filter((x) => hasAnyValue(x.excessOverride)).map((x) => personName(x)),
    ...(d.anyDriverUnnamed.enabled && hasAnyValue(d.anyDriverUnnamed.excessOverride) ? ['Any driver – Unnamed'] : []),
  ]

  return (
    <div className="review">
      <h3>Policy details</h3>
      <KeyValues items={[
        ['Policy type', d.policyType],
        ['Cover type', labelOf(coverTypes, d.coverType)],
        ['Class of business', d.classOfBusiness],
        ['Sub class of business', d.subClassOfBusiness],
        ['Policy number', d.policyNumber],
        ...(d.policyType === 'Fleet' ? [['Year of account', d.yearOfAccount] as [string, number | null]] : []),
        ['Start', dateTime(d.startDate, d.startTime)],
        ['End', dateTime(d.endDate, d.endTime)],
        ['Cancelled', d.cancelled ? `Yes – ${dateTime(d.cancelledDate, d.cancelledTime)}` : 'No'],
        ['Currency', d.currency],
        ['Policy reference', d.policyRef],
        ['Contract name', d.contractName],
        ['Policy name', d.policyName],
      ]} />

      <h3>Client information</h3>
      <KeyValues items={[
        ['Client', client?.name],
        ['Client type', client ? clientTypeLabels[client.clientType] : ''],
        ['Scheme', scheme?.name],
      ]} />

      <h3>Claims handling</h3>
      <KeyValues items={[
        ['Jurisdiction', d.jurisdiction],
        ['Region', d.region],
        ['Policy trigger date', d.policyTriggerDate],
        ['Vehicle use', d.vehicleUse],
        ['Uninsured loss recovery', yesNo(d.uninsuredLossRecovery)],
      ]} />

      <h3>Financial</h3>
      <KeyValues items={[
        ['Deductible', money(d.deductible)],
        ['Aggregate', money(d.aggregate)],
        ['Imprest', d.imprest ? `Yes – limit ${money(d.imprestTransactionLimit) || 'not set'}` : 'No'],
        ['Associated refund account', d.associatedRefundAccount ? `Yes – non ranking excess ${money(d.nonRankingExcess) || 'not set'}` : 'No'],
      ]} />

      <h3>Involvements</h3>
      <KeyValues items={[
        ['Insurer', insurerName],
        ['Re-insurer', reInsurers.find((e) => e.id === d.reInsurerId)?.name ?? 'None'],
        ['Captive', captives.find((e) => e.id === d.captiveId)?.name ?? 'None'],
        ['Brokers', brokerNames || 'None'],
      ]} />

      <h3>Excesses</h3>
      <KeyValues items={excessCategories.map(({ key, label }) => [
        label,
        policyExcess[key].total == null ? '' : `${money(policyExcess[key].total)} (C ${money(policyExcess[key].compulsory.value) || '–'} + V ${money(policyExcess[key].voluntary.value) || '–'})`,
      ])} />
      <p className="muted">{d.overridesApply && overridden.length ? `Overrides: ${overridden.join(', ')}` : 'No overrides – the policy excess applies to everyone.'}</p>

      <h3>Policyholders</h3>
      <ul>{d.policyholders.map((h, i) => <li key={i}>{h.name}{i === 0 && ' – main'} ({h.addressIds.length} address{h.addressIds.length === 1 ? '' : 'es'} on this policy)</li>)}</ul>

      <h3>Named drivers</h3>
      {d.drivers.length || d.anyDriverUnnamed.enabled ? (
        <ul>
          {d.drivers.map((x, i) => <li key={i}>{personName(x)} ({formatDate(x.startDate)} → {formatDate(x.endDate) || 'open'})</li>)}
          {d.anyDriverUnnamed.enabled && <li>Any driver – Unnamed</li>}
        </ul>
      ) : <p className="muted">None</p>}

      <h3>Vehicles</h3>
      {d.vehicles.length ? (
        <ul>{d.vehicles.map((v, i) => <li key={i}>{v.registration} – {v.make} {v.model}{v.vehicleType && ` (${v.vehicleType})`}{v.modifications && ' – modified'}</li>)}</ul>
      ) : <p className="muted">None</p>}
    </div>
  )
}
