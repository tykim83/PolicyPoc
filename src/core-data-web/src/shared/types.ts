// Mirrors the API's Address: everything that has an address has a list of them.
export type Address = {
  id: string // '' until saved; kept across edits (a policy points at a policyholder's addresses by id)
  locationType: string | null
  region: string | null
  startDate: string | null
  endDate: string | null
  line1: string | null
  line2: string | null
  line3: string | null
  town: string | null
  county: string | null
  postcode: string | null
  country: string | null
}

export const emptyAddress = (): Address => ({
  id: '', locationType: '', region: '', startDate: '', endDate: '',
  line1: '', line2: '', line3: '', town: '', county: '', postcode: '', country: 'United Kingdom',
})

// Same values the API accepts. Region is the same list as the policy region for now.
export const locationTypes = ['Billing', 'Correspondence', 'Instructing', 'Depot']
export const regions = ['UK', 'UK Branch', 'Ireland']
