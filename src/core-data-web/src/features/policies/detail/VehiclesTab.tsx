import { formatDate } from '../../../shared/format'
import { Empty, Panel } from '../../../shared/ui/layout'
import type { PolicyDetail } from '../policyTypes'

export function VehiclesTab({ policy }: { policy: PolicyDetail }) {
  return (
    <Panel title="Vehicles">
      {policy.vehicles.length === 0 ? (
        <Empty>No vehicles on this policy</Empty>
      ) : (
        <table className="plain">
          <thead>
            <tr><th>Registration</th><th>Make</th><th>Model</th><th>Has modifications</th><th>Cover start</th><th>Cover end</th></tr>
          </thead>
          <tbody>
            {policy.vehicles.map((v) => (
              <tr key={v.registration}>
                <td>{v.registration}</td>
                <td>{v.make}</td>
                <td>{v.model}</td>
                <td>{v.hasModifications ? 'Yes' : 'No'}</td>
                <td>{formatDate(v.startDate) || 'N/A'}</td>
                <td>{formatDate(v.endDate) || 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Panel>
  )
}
