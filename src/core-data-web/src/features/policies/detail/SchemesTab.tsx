import { useAtomValue } from 'jotai'
import { Panel } from '../../../shared/ui/layout'
import { clientsAtom } from '../../clients/clientAtoms'
import type { PolicyDetail } from '../policyTypes'

export function SchemesTab({ policy }: { policy: PolicyDetail }) {
  const clients = useAtomValue(clientsAtom)
  const scheme = clients.find((c) => c.id === policy.client.clientId)?.schemes.find((s) => s.id === policy.scheme.schemeId)

  return (
    <Panel title="Linked Scheme(s)">
      <table className="plain">
        <thead><tr><th>Scheme</th><th>Client</th><th>Currencies</th></tr></thead>
        <tbody>
          <tr>
            <td>{policy.scheme.name}</td>
            <td>{policy.client.name}</td>
            <td>{scheme?.currencies.join(', ')}</td>
          </tr>
        </tbody>
      </table>
    </Panel>
  )
}
