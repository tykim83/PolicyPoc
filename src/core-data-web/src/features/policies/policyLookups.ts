import type { ExcessCategory } from './policyTypes'

// Same values the API validators accept. Will come from the Metadata area later.
export const policyTypes = ['Fleet', 'Private']
export const classesOfBusiness = ['Motor', 'Motor Fleet', 'Commercial Motor']
export const subClassesOfBusiness = ['Private Car', 'Commercial Vehicle', 'Fleet', 'Motor Trade', 'Taxi / Private Hire']
export const titles = ['Mr', 'Mrs', 'Ms', 'Miss', 'Dr', 'Mx']
export const jurisdictions = ['England & Wales', 'Scotland', 'Northern Ireland', 'Republic of Ireland']
export { regions } from '../../shared/types' // same list as an address region for now
export const policyTriggerDates = ['Date of Incident', 'Instruction Date']
export const vehicleUses = [
  'Social, domestic & pleasure',
  'Social, domestic, pleasure & commuting',
  'Business use (class 1)',
  'Business use (class 2)',
  'Business use (class 3 / commercial travelling)',
  'Carriage of own goods',
  'Haulage / carriage of goods for hire and reward',
  'Hire and reward (passengers / taxi)',
  'Courier / delivery',
  'Motor trade',
]
export const vehicleTypes = ['Car', 'Van', 'Pickup', 'Minibus', 'HGV', 'Motorcycle', 'Other']
export const fuelTypes = ['Petrol', 'Diesel', 'Hybrid', 'Electric', 'Other']
export const securityDevices = ['Immobiliser', 'Alarm', 'Alarm and immobiliser', 'Steering lock']

export const coverTypes = [
  { value: 'FullyComprehensive', label: 'Fully Comprehensive' },
  { value: 'ThirdPartyOnly', label: 'Third Party Only' },
  { value: 'ThirdPartyFireAndTheft', label: 'Third Party Fire and Theft' },
  { value: 'Multiple', label: 'Multiple' },
]

export const adaptations = [
  { value: 'PreferredCommunicationMethod', label: 'Preferred Communication Method (e.g. Post)' },
  { value: 'PreferredCommunicationFormat', label: 'Preferred Communication Format (e.g. Large Font)' },
  { value: 'OtherRequirements', label: 'Other Requirement(s)' },
]

export const excessCategories: { key: ExcessCategory; label: string }[] = [
  { key: 'accidentalDamage', label: 'Accidental damage' },
  { key: 'glassReplacement', label: 'Glass replacement' },
  { key: 'glassRepair', label: 'Glass repair' },
  { key: 'fireAndTheft', label: 'Fire and theft' },
  { key: 'maliciousDamage', label: 'Malicious damage' },
  { key: 'contents', label: 'Contents' },
]

export const labelOf = (list: { value: string; label: string }[], value: string | null | undefined) =>
  list.find((x) => x.value === value)?.label ?? value ?? ''
