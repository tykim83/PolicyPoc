import { useAtomValue, useSetAtom } from 'jotai'
import { formatDate } from '../../../shared/format'
import { policiesAtom, selectedPolicyIdAtom } from '../policyAtoms'

export function PolicyList() {
  const policies = useAtomValue(policiesAtom)
  const open = useSetAtom(selectedPolicyIdAtom)

  if (policies === undefined) return <div className="card muted">Loading policies…</div>
  if (policies.length === 0) return <div className="card muted">No policies match these filters.</div>

  return (
    <>
      <table className="card">
        <thead>
          <tr>
            <th>Client</th>
            <th>Scheme</th>
            <th>Policy number</th>
            <th>Policyholder</th>
            <th>Start date</th>
            <th>End date</th>
            <th>Policy type</th>
            <th>Class of business</th>
          </tr>
        </thead>
        <tbody>
          {policies.map((p) => (
            <tr key={p.id} className="clickable" onClick={() => open(p.id)}>
              <td><strong>{p.clientName}</strong></td>
              <td>{p.schemeName}</td>
              <td>
                {p.policyNumber}
                {p.cancelled && <span className="tag danger">Cancelled</span>}
              </td>
              <td>{p.leadPolicyholder}</td>
              <td>{formatDate(p.startDate)}</td>
              <td>{formatDate(p.endDate)}</td>
              <td><span className="tag">{p.policyType}</span></td>
              <td>{p.classOfBusiness}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="muted">{policies.length} policies</p>
    </>
  )
}
