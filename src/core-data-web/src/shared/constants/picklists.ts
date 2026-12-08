// Every value list a user picks from, in one place: same values the API's Picklists accepts.
// In code for now; they will come from the database (Metadata area) later, and then only this file changes.

// Policy
export const policyTypes = ['Fleet', 'Private']
export const coverTypes = [
  { value: 'FullyComprehensive', label: 'Fully Comprehensive' },
  { value: 'ThirdPartyOnly', label: 'Third Party Only' },
  { value: 'ThirdPartyFireAndTheft', label: 'Third Party Fire and Theft' },
  { value: 'Multiple', label: 'Multiple' },
]
export const classesOfBusiness = ['Motor', 'Motor Fleet', 'Commercial Motor']
export const subClassesOfBusiness = ['Private Car', 'Commercial Vehicle', 'Fleet', 'Motor Trade', 'Taxi / Private Hire']
export const jurisdictions = ['England & Wales', 'Scotland', 'Northern Ireland', 'Republic of Ireland']
export const regions = ['UK', 'UK Branch', 'Ireland'] // policy and address region (same list for now)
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

// Vehicle
export const vehicleTypes = ['Car', 'Van', 'Pickup', 'Minibus', 'HGV', 'Motorcycle', 'Other']
export const fuelTypes = ['Petrol', 'Diesel', 'Hybrid', 'Electric', 'Other']
export const securityDevices = ['Immobiliser', 'Alarm', 'Alarm and immobiliser', 'Steering lock']

// Address
export const addressLocationTypes = ['Billing', 'Correspondence', 'Instructing', 'Depot']

// Person
export const titles = ['Mr', 'Mrs', 'Ms', 'Miss', 'Dr', 'Mx']
export const vulnerabilityAdaptations = [
  { value: 'PreferredCommunicationMethod', label: 'Preferred Communication Method (e.g. Post)' },
  { value: 'PreferredCommunicationFormat', label: 'Preferred Communication Format (e.g. Large Font)' },
  { value: 'OtherRequirements', label: 'Other Requirement(s)' },
]

// The label of a stored value, e.g. 'ThirdPartyOnly' -> 'Third Party Only'.
export const labelOf = (list: { value: string; label: string }[], value: string | null | undefined) =>
  list.find((x) => x.value === value)?.label ?? value ?? ''
