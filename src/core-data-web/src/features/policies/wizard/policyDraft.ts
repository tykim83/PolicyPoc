import type { Client } from '../../clients/clientTypes'
import type { AnyDriverUnnamed, Driver, Excess, PolicyDetail, PolicyForm, Policyholder, Vehicle } from '../policyTypes'
import { hasAnyValue } from '../excess'

// What the wizard edits. Same as PolicyForm, except dates and times are separate
// inputs, "overrides apply" is an explicit Yes/No, and a policyholder keeps its name for display.
export type PolicyDraft = {
  clientId: string
  schemeId: string
  policyType: string
  policyNumber: string
  coverType: string
  startDate: string
  startTime: string
  endDate: string
  endTime: string
  cancelled: boolean
  cancelledDate: string
  cancelledTime: string
  yearOfAccount: number | null
  classOfBusiness: string
  subClassOfBusiness: string
  deductible: number | null
  currency: string
  policyRef: string
  contractName: string
  policyName: string
  jurisdiction: string
  region: string
  policyTriggerDate: string
  vehicleUse: string
  uninsuredLossRecovery: boolean
  aggregate: number | null
  imprest: boolean
  imprestTransactionLimit: number | null
  associatedRefundAccount: boolean
  nonRankingExcess: number | null
  insurerId: string
  reInsurerId: string
  captiveId: string
  brokerIds: string[]
  policyholders: PolicyholderDraft[]
  drivers: Driver[]
  anyDriverUnnamed: AnyDriverUnnamed
  overridesApply: boolean
  excess: Excess
  vehicles: Vehicle[]
}

export type PolicyholderDraft = Policyholder & { name: string }

export const steps = ['Client', 'Policy details', 'Policy involvements', 'Policyholder & Drivers', 'Vehicles', 'Excesses', 'Review']

const thisYear = new Date().getFullYear()
export const yearsOfAccount = Array.from({ length: 6 }, (_, i) => String(thisYear + 1 - i))

export const emptyDraft = (): PolicyDraft => ({
  clientId: '', schemeId: '',
  policyType: '', policyNumber: '', coverType: '',
  startDate: '', startTime: '00:00', endDate: '', endTime: '23:59',
  cancelled: false, cancelledDate: '', cancelledTime: '00:00',
  yearOfAccount: thisYear, classOfBusiness: '', subClassOfBusiness: '',
  deductible: null, currency: '',
  policyRef: '', contractName: '', policyName: '', jurisdiction: '', region: '', policyTriggerDate: '', vehicleUse: '',
  uninsuredLossRecovery: false, aggregate: null, imprest: false, imprestTransactionLimit: null,
  associatedRefundAccount: false, nonRankingExcess: null,
  insurerId: '', reInsurerId: '', captiveId: '', brokerIds: [],
  policyholders: [newPolicyholder()], drivers: [], anyDriverUnnamed: { enabled: false, excessOverride: null },
  overridesApply: false, excess: {}, vehicles: [],
})

// Empty until a policyholder entity is picked or created.
export const newPolicyholder = (): PolicyholderDraft => ({ entityId: '', name: '', addressIds: [], excessOverride: null })
export const newDriver = (startDate: string): Driver => ({
  id: '', title: '', firstName: '', middleName: '', lastName: '', dateOfBirth: '', email: '', phone: '',
  addresses: [], vulnerability: null, excessOverride: null, startDate, endDate: '',
})
export const newVehicle = (startDate: string): Vehicle => ({
  id: '', registration: '', registrationDate: '', registeredOwner: '', vehicleType: '', make: '', model: '', fuel: '',
  value: null, annualMileage: null, currentMileage: null, securityDevice: '', modifications: '',
  trackingFitted: false, garagedOvernight: false, leftHandDrive: false, trailerAttached: false, hazardousGoods: false, carriesSignage: false,
  notes: '', startDate, endDate: '',
})

export const isInsurerClient = (client: Client | undefined) => client?.clientType === 'Insurer'

// Edit: fill the wizard from a saved policy. Stored times are UTC ("2026-01-01T00:00:00+00:00").
export function draftFromPolicy(p: PolicyDetail): PolicyDraft {
  const people = [...p.policyholders, ...p.drivers]
  return {
    clientId: p.client.clientId,
    schemeId: p.scheme.schemeId,
    policyType: p.policyType,
    policyNumber: p.policyNumber,
    coverType: p.coverType,
    startDate: p.startDate.slice(0, 10),
    startTime: p.startDate.slice(11, 16),
    endDate: p.endDate?.slice(0, 10) ?? '',
    endTime: p.endDate?.slice(11, 16) ?? '23:59',
    cancelled: p.cancelled,
    cancelledDate: p.cancelledDate?.slice(0, 10) ?? '',
    cancelledTime: p.cancelledDate?.slice(11, 16) ?? '00:00',
    yearOfAccount: p.yearOfAccount ?? thisYear,
    classOfBusiness: p.classOfBusiness ?? '',
    subClassOfBusiness: p.subClassOfBusiness ?? '',
    deductible: p.deductible,
    currency: p.currency ?? '',
    policyRef: p.policyRef ?? '',
    contractName: p.contractName ?? '',
    policyName: p.policyName ?? '',
    jurisdiction: p.jurisdiction ?? '',
    region: p.region ?? '',
    policyTriggerDate: p.policyTriggerDate ?? '',
    vehicleUse: p.vehicleUse ?? '',
    uninsuredLossRecovery: p.uninsuredLossRecovery,
    aggregate: p.aggregate,
    imprest: p.imprest,
    imprestTransactionLimit: p.imprestTransactionLimit,
    associatedRefundAccount: p.associatedRefundAccount,
    nonRankingExcess: p.nonRankingExcess,
    insurerId: p.insurer?.entityId ?? '',
    reInsurerId: p.reInsurer?.entityId ?? '',
    captiveId: p.captive?.entityId ?? '',
    brokerIds: p.brokers.map((b) => b.entityId),
    policyholders: p.policyholders.length
      ? p.policyholders.map((h) => ({ entityId: h.entityId, name: h.name, addressIds: h.addressIds, excessOverride: h.excessOverride }))
      : [newPolicyholder()],
    drivers: p.drivers,
    anyDriverUnnamed: p.anyDriverUnnamed,
    overridesApply: people.some((x) => x.excessOverride) || !!p.anyDriverUnnamed.excessOverride,
    excess: p.excess,
    vehicles: p.vehicles,
  }
}

// Submit: the body for POST/PUT. Empty strings become null; overrides are dropped when "No".
export function toForm(d: PolicyDraft): PolicyForm {
  const keepOverride = (o: Excess | null) => (d.overridesApply && hasAnyValue(o) ? o : null)
  const dateTime = (date: string, time: string) => (date ? `${date}T${time || '00:00'}:00Z` : null)

  const form: PolicyForm = {
    clientId: d.clientId,
    schemeId: d.schemeId,
    policyType: d.policyType,
    policyNumber: d.policyNumber.trim(),
    coverType: d.coverType,
    startDate: dateTime(d.startDate, d.startTime),
    endDate: dateTime(d.endDate, d.endTime),
    cancelled: d.cancelled,
    cancelledDate: d.cancelled ? dateTime(d.cancelledDate, d.cancelledTime) : null,
    yearOfAccount: d.policyType === 'Fleet' ? d.yearOfAccount : null,
    classOfBusiness: d.classOfBusiness,
    subClassOfBusiness: d.subClassOfBusiness,
    deductible: d.deductible,
    currency: d.currency,
    policyRef: d.policyRef.trim(),
    contractName: d.contractName.trim(),
    policyName: d.policyName.trim(),
    jurisdiction: d.jurisdiction,
    region: d.region,
    policyTriggerDate: d.policyTriggerDate,
    vehicleUse: d.vehicleUse,
    uninsuredLossRecovery: d.uninsuredLossRecovery,
    aggregate: d.aggregate,
    imprest: d.imprest,
    imprestTransactionLimit: d.imprest ? d.imprestTransactionLimit : null,
    associatedRefundAccount: d.associatedRefundAccount,
    nonRankingExcess: d.associatedRefundAccount ? d.nonRankingExcess : null,
    insurerId: d.insurerId,
    reInsurerId: d.reInsurerId,
    captiveId: d.captiveId,
    brokerIds: d.brokerIds.filter(Boolean),
    policyholders: d.policyholders.map((h) => ({ entityId: h.entityId, addressIds: h.addressIds, excessOverride: keepOverride(h.excessOverride) })),
    drivers: d.drivers.map((x) => ({ ...x, excessOverride: keepOverride(x.excessOverride) })),
    anyDriverUnnamed: {
      enabled: d.anyDriverUnnamed.enabled,
      excessOverride: d.anyDriverUnnamed.enabled ? keepOverride(d.anyDriverUnnamed.excessOverride) : null,
    },
    excess: d.excess,
    vehicles: d.vehicles,
  }

  return JSON.parse(JSON.stringify(form, (_key, value) => (value === '' ? null : value)))
}

// Checks before moving to the next step (same rules as the mockup; the API checks everything again).
export function validateStep(step: number, d: PolicyDraft, client: Client | undefined): string | null {
  switch (step) {
    case 0:
      if (!d.clientId) return 'Select a client'
      if (!d.schemeId) return 'Select a scheme'
      return null
    case 1:
      if (!d.policyType || !d.policyNumber.trim() || !d.coverType || !d.startDate)
        return 'Policy type, policy number, cover type and start date are required'
      if (d.endDate && `${d.endDate}T${d.endTime}` < `${d.startDate}T${d.startTime}`) return 'End date must be after start date'
      if (d.cancelled && !d.cancelledDate) return 'Cancelled date is required'
      return null
    case 2:
      if (!isInsurerClient(client) && !d.insurerId) return 'Select an insurer'
      if (d.brokerIds.some((id) => !id)) return 'Select a broker or remove the empty row'
      return null
    case 3: {
      if (d.policyholders.length === 0) return 'Add at least one policyholder'
      for (const [i, h] of d.policyholders.entries())
        if (!h.entityId) return `Policyholder ${i + 1}: select or create the policyholder (and save it)`
      if (new Set(d.policyholders.map((h) => h.entityId)).size < d.policyholders.length) return 'The same policyholder is added twice'
      if (d.drivers.some((x) => !x.lastName)) return 'Each named driver needs a last name'
      if (d.drivers.some((x) => !x.startDate)) return 'Each named driver needs a date cover started'
      if (d.drivers.some((x) => x.endDate && x.startDate && x.endDate < x.startDate))
        return 'Driver date cover ended must be after date cover started'
      return null
    }
    case 4:
      if (d.vehicles.some((v) => !v.registration.trim())) return 'Each vehicle needs a registration'
      if (d.vehicles.some((v) => v.endDate && v.startDate && v.endDate < v.startDate))
        return 'Vehicle date cover ended must be after date cover started'
      if (onCoverTwice(d.vehicles)) return `${onCoverTwice(d.vehicles)} is on cover twice at the same time`
      return null
    default:
      return null
  }
}

// Same rule as the API: a registration can come back on cover later, but not with overlapping dates.
// Returns the first registration that overlaps, or null.
function onCoverTwice(vehicles: Vehicle[]): string | null {
  const reg = (v: Vehicle) => v.registration.replace(/\s/g, '').toUpperCase()
  for (let i = 0; i < vehicles.length; i++)
    for (let j = i + 1; j < vehicles.length; j++) {
      const [a, b] = [vehicles[i], vehicles[j]]
      if (reg(a) !== reg(b)) continue
      if ((a.startDate || '0000') <= (b.endDate || '9999') && (b.startDate || '0000') <= (a.endDate || '9999')) return reg(a)
    }
  return null
}
