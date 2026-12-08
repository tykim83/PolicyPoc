import type { Address } from '../../shared/types'
import type { EntityType, Vulnerability } from '../entities/entityTypes'

export type { Vulnerability }

// Mirrors the API (GetPoliciesResponse, GetPolicyByIdResponse, PolicyForm).

export type PolicyFilters = {
  policyType: string
  classOfBusiness: string
  search: string
}

export type PolicySummary = {
  id: string
  policyNumber: string
  policyType: string
  classOfBusiness: string | null
  clientName: string
  schemeName: string
  leadPolicyholder: string
  startDate: string
  endDate: string | null
  cancelled: boolean
}

export type ExcessAmount = { compulsory: number | null; voluntary: number | null }
export type ExcessCategory = 'accidentalDamage' | 'glassReplacement' | 'glassRepair' | 'fireAndTheft' | 'maliciousDamage' | 'contents'
export type Excess = Partial<Record<ExcessCategory, ExcessAmount | null>>

export type Person = {
  title: string | null
  firstName: string | null
  middleName: string | null
  lastName: string | null
  dateOfBirth: string | null
  email: string | null
  phone: string | null
  addresses: Address[]
  vulnerability: Vulnerability | null
}

// What the policy form sends: the policyholder entity, which of its addresses apply, and the excess.
export type Policyholder = {
  entityId: string
  addressIds: string[]
  excessOverride: Excess | null
}

// What GET /policies/{id} returns: the link and excess from the policy, the rest from the entity.
// addresses = only the ones selected for this policy. entityType is null if the entity is gone.
export type PolicyholderDetail = Person & Policyholder & {
  name: string
  isLead: boolean
  entityType: EntityType | null
}

export type Driver = Person & {
  id: string
  startDate: string | null
  endDate: string | null
  excessOverride: Excess | null
}

export type Vehicle = {
  id: string
  registration: string
  registrationDate: string | null
  registeredOwner: string | null
  vehicleType: string | null
  make: string | null
  model: string | null
  fuel: string | null
  value: number | null
  annualMileage: number | null
  currentMileage: number | null
  securityDevice: string | null // null = none
  modifications: string | null // null = none
  trackingFitted: boolean
  garagedOvernight: boolean
  leftHandDrive: boolean
  trailerAttached: boolean
  hazardousGoods: boolean
  carriesSignage: boolean
  notes: string | null
  // Cover on this policy
  startDate: string | null
  endDate: string | null
}

export type AnyDriverUnnamed = { enabled: boolean; excessOverride: Excess | null }

type Ref<K extends string> = { [P in K]: string } & { name: string }

export type PolicyDetail = {
  id: string
  client: Ref<'clientId'>
  scheme: Ref<'schemeId'>
  policyType: string
  policyNumber: string
  coverType: string
  startDate: string
  endDate: string | null
  cancelled: boolean
  cancelledDate: string | null
  yearOfAccount: number | null
  classOfBusiness: string | null
  subClassOfBusiness: string | null
  typeOfInsurer: string | null
  deductible: number | null
  currency: string | null
  policyRef: string | null
  contractName: string | null
  policyName: string | null
  jurisdiction: string | null
  region: string | null
  policyTriggerDate: string | null
  vehicleUse: string | null
  uninsuredLossRecovery: boolean
  aggregate: number | null
  imprest: boolean
  imprestTransactionLimit: number | null // only when imprest
  associatedRefundAccount: boolean
  nonRankingExcess: number | null // only when associatedRefundAccount
  insurer: Ref<'entityId'> | null
  reInsurer: Ref<'entityId'> | null
  captive: Ref<'entityId'> | null
  brokers: Ref<'entityId'>[]
  policyholders: PolicyholderDetail[]
  drivers: Driver[]
  anyDriverUnnamed: AnyDriverUnnamed
  excess: Excess
  vehicles: Vehicle[]
  createdAt: string
  updatedAt: string
}

// Body of POST /api/v1/policies and PUT /api/v1/policies/{id}.
export type PolicyForm = {
  clientId: string
  schemeId: string
  policyType: string
  policyNumber: string
  coverType: string
  startDate: string | null
  endDate: string | null
  cancelled: boolean
  cancelledDate: string | null
  yearOfAccount: number | null
  classOfBusiness: string | null
  subClassOfBusiness: string | null
  deductible: number | null
  currency: string | null
  policyRef: string | null
  contractName: string | null
  policyName: string | null
  jurisdiction: string | null
  region: string | null
  policyTriggerDate: string | null
  vehicleUse: string | null
  uninsuredLossRecovery: boolean
  aggregate: number | null
  imprest: boolean
  imprestTransactionLimit: number | null // only when imprest
  associatedRefundAccount: boolean
  nonRankingExcess: number | null // only when associatedRefundAccount
  insurerId: string | null
  reInsurerId: string | null
  captiveId: string | null
  brokerIds: string[]
  policyholders: Policyholder[]
  drivers: Driver[]
  anyDriverUnnamed: AnyDriverUnnamed
  excess: Excess
  vehicles: Vehicle[]
}
