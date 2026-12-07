import { NumberField, SelectField, TextField, YesNoField } from '../../../../shared/ui/fields'
import { Info } from '../../../../shared/ui/layout'
import { clientTypeLabels } from '../../../clients/clientTypes'
import { classesOfBusiness, coverTypes, policyTypes, subClassesOfBusiness } from '../../policyLookups'
import { yearsOfAccount } from '../policyDraft'
import { useDraft, useDraftClient } from '../wizardAtoms'

export function PolicyDetailsStep() {
  const { draft, update } = useDraft()
  const client = useDraftClient()
  const scheme = client?.schemes.find((s) => s.id === draft.schemeId)
  const currencies = scheme?.currencies ?? []

  return (
    <>
      <Info>Client: <b>{client?.name}</b> · Scheme: <b>{scheme?.name}</b></Info>
      <h3>Policy details</h3>
      <div className="grid">
        <SelectField label="Policy type" required value={draft.policyType} onChange={(policyType) => update({ policyType })} options={policyTypes} />
        <TextField label="Policy number" required value={draft.policyNumber} onChange={(policyNumber) => update({ policyNumber })} />
        <SelectField label="Cover type" required value={draft.coverType} onChange={(coverType) => update({ coverType })} options={coverTypes} />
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

        <SelectField label="Class of business" value={draft.classOfBusiness} onChange={(classOfBusiness) => update({ classOfBusiness })} options={classesOfBusiness} />
        <SelectField label="Sub class of business" value={draft.subClassOfBusiness} onChange={(subClassOfBusiness) => update({ subClassOfBusiness })} options={subClassesOfBusiness} />
        <TextField label="Type of insurer" hint="= client type" value={client ? clientTypeLabels[client.clientType] : ''} />
        <NumberField label="Deductible" value={draft.deductible} onChange={(deductible) => update({ deductible })} />
        {currencies.length > 1 ? (
          <SelectField label="Currency" hint="from scheme" value={draft.currency} onChange={(currency) => update({ currency })} options={currencies} blank={false} />
        ) : (
          <TextField label="Currency" hint="from scheme" value={draft.currency} />
        )}
      </div>
    </>
  )
}
