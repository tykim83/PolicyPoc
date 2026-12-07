export type Address = {
  line1: string | null
  line2: string | null
  line3: string | null
  town: string | null
  county: string | null
  postcode: string | null
  country: string | null
}

export const emptyAddress = (): Address => ({
  line1: '', line2: '', line3: '', town: '', county: '', postcode: '', country: 'United Kingdom',
})
