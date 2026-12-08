import { formatAddress, formatPeriod } from '../format'
import type { Address } from '../types'

// One line per address: type and region tags, the address, and when it applies.
export function AddressLine({ address }: { address: Address }) {
  const period = formatPeriod(address.startDate, address.endDate)
  return (
    <span className="address-line">
      {address.locationType && <span className="tag">{address.locationType}</span>}
      {address.region && <span className="tag">{address.region}</span>}
      {' '}{formatAddress(address) || <span className="muted">No address lines</span>}
      {period && <span className="muted"> · {period}</span>}
    </span>
  )
}

export function AddressesView({ addresses, empty = 'No addresses' }: { addresses: Address[]; empty?: string }) {
  if (addresses.length === 0) return <p className="muted">{empty}</p>
  return (
    <ul className="addresses">
      {addresses.map((a) => <li key={a.id}><AddressLine address={a} /></li>)}
    </ul>
  )
}
