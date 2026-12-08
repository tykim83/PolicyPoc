import { currencySymbol } from '../../../../shared/format'
import { NumberField, SelectField, TextField, YesNoField } from '../../../../shared/ui/fields'
import { Info } from '../../../../shared/ui/layout'
import { clientTypeLabels } from '../../../clients/clientTypes'
import { classesOfBusiness, coverTypes, jurisdictions, policyTriggerDates, policyTypes, regions, subClassesOfBusiness, vehicleUses } from '../../../../shared/constants/picklists'
import { yearsOfAccount } from '../policyDraft'
import { useDraft, useDraftClient } from '../wizardAtoms'

export function PolicyDetailsStep() {
  const { draft, update } = useDraft()
  const client = useDraftClient()
  const scheme = client?.schemes.find((s) => s.id === draft.schemeId)
  const currencies = scheme?.currencies ?? []
  const symbol = currencySymbol(draft.currency || 'GBP')

  return (
    <>
      <Info>Client: <b>{client?.name}</b> · Scheme: <b>{scheme?.name}</b></Info>
      <h3>Policy details</h3>
      <div className="grid">
        <SelectField label="Policy type" required value={draft.policyType} onChange={(policyType) => update({ policyType })} options={policyTypes} />
        <SelectField label="Cover type" required value={draft.coverType} onChange={(coverType) => update({ coverType })} options={coverTypes} />
        <SelectField label="Class of business" value={draft.classOfBusiness} onChange={(classOfBusiness) => update({ classOfBusiness })} options={classesOfBusiness} />
        <SelectField label="Sub class of business" value={draft.subClassOfBusiness} onChange={(subClassOfBusiness) => update({ subClassOfBusiness })} options={subClassesOfBusiness} />
        <TextField label="Policy number" required value={draft.policyNumber} onChange={(policyNumber) => update({ policyNumber })} />
        {draft.policyType === 'Fleet' ? (
          <SelectField
            label="Year of account"
            hint="Fleet only"
            value={String(draft.yearOfAccount ?? '')}
            onChange={(v) => update({ yearOfAccount: Number(v) })}
            options={yearsOfAccount}
            blank={false}
          />
        ) : <div />}

        <div className="pair">
          <TextField label="Start date" required type="date" value={draft.startDate} onChange={(startDate) => update({ startDate })} />
          <TextField label="Time" type="time" value={draft.startTime} onChange={(startTime) => update({ startTime })} />
        </div>
        <div className="pair">
          <TextField label="End date" type="date" value={draft.endDate} onChange={(endDate) => update({ endDate })} />
          <TextField label="Time" type="time" value={draft.endTime} onChange={(endTime) => update({ endTime })} />
        </div>

        <YesNoField label="Cancelled" value={draft.cancelled} onChange={(cancelled) => update({ cancelled })} />
        {draft.cancelled ? (
          <div className="pair">
            <TextField label="Policy cancelled date" required type="date" value={draft.cancelledDate} onChange={(cancelledDate) => update({ cancelledDate })} />
            <TextField label="Time" type="time" value={draft.cancelledTime} onChange={(cancelledTime) => update({ cancelledTime })} />
          </div>
        ) : <div />}

        <TextField label="Type of insurer" hint="= client type" value={client ? clientTypeLabels[client.clientType] : ''} />
        {currencies.length > 1 ? (
          <SelectField label="Currency" hint="from scheme" value={draft.currency} onChange={(currency) => update({ currency })} options={currencies} blank={false} />
        ) : (
          <TextField label="Currency" hint="from scheme" value={draft.currency} />
        )}
        <TextField label="Policy reference" value={draft.policyRef} onChange={(policyRef) => update({ policyRef })} />
        <TextField label="Contract name" value={draft.contractName} onChange={(contractName) => update({ contractName })} />
        <TextField label="Policy name" value={draft.policyName} onChange={(policyName) => update({ policyName })} />
      </div>

      <h3>Claims handling</h3>
      <div className="grid">
        <SelectField label="Jurisdiction" value={draft.jurisdiction} onChange={(jurisdiction) => update({ jurisdiction })} options={jurisdictions} />
        <SelectField label="Region" value={draft.region} onChange={(region) => update({ region })} options={regions} />
        <SelectField label="Policy trigger date" value={draft.policyTriggerDate} onChange={(policyTriggerDate) => update({ policyTriggerDate })} options={policyTriggerDates} />
        <SelectField label="Vehicle use" value={draft.vehicleUse} onChange={(vehicleUse) => update({ vehicleUse })} options={vehicleUses} />
        <YesNoField label="Uninsured loss recovery" value={draft.uninsuredLossRecovery} onChange={(uninsuredLossRecovery) => update({ uninsuredLossRecovery })} />
      </div>

      <h3>Financial</h3>
      <div className="grid">
        <NumberField label="Deductible" hint={symbol} value={draft.deductible} onChange={(deductible) => update({ deductible })} />
        <NumberField label="Aggregate" hint={symbol} value={draft.aggregate} onChange={(aggregate) => update({ aggregate })} />
        <YesNoField label="Imprest" value={draft.imprest} onChange={(imprest) => update({ imprest })} />
        {draft.imprest ? (
          <NumberField label="Imprest transaction limit" hint={symbol} value={draft.imprestTransactionLimit} onChange={(imprestTransactionLimit) => update({ imprestTransactionLimit })} />
        ) : <div />}
        <YesNoField label="Associated refund account" value={draft.associatedRefundAccount} onChange={(associatedRefundAccount) => update({ associatedRefundAccount })} />
        {draft.associatedRefundAccount ? (
          <NumberField label="Non ranking excess" hint={symbol} value={draft.nonRankingExcess} onChange={(nonRankingExcess) => update({ nonRankingExcess })} />
        ) : <div />}
      </div>
    </>
  )
}
