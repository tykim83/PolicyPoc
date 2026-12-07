export type Scheme = { id: string; name: string; currencies: string[] }

export type Client = {
  id: string
  name: string
  clientType: 'Insurer' | 'NonInsurer' | 'Private'
  schemes: Scheme[]
}

export const clientTypeLabels: Record<Client['clientType'], string> = {
  Insurer: 'Insurer',
  NonInsurer: 'Non-insurer',
  Private: 'Private',
}
