import { useAtomValue, useSetAtom } from 'jotai'
import { useState } from 'react'
import { selectedPolicyAtom, selectedPolicyIdAtom } from '../policyAtoms'
import { openEditWizardAtom } from '../wizard/wizardAtoms'
import { DetailsTab } from './DetailsTab'
import { ExcessTab } from './ExcessTab'
import { FinancialTab } from './FinancialTab'
import { InvolvementsTab } from './InvolvementsTab'
import { PeopleTab } from './PeopleTab'
import { VehiclesTab } from './VehiclesTab'
import { Empty, Panel } from '../../../shared/ui/layout'

const tabs = ['Policy Details', 'Policy Excesses', 'Financial Excesses', 'Policy Involvements', 'Policyholder(s)/Drivers', 'Vehicles', 'Documents'] as const

// Full page for one policy, like the mockup: breadcrumbs, header, ⋮ menu and tabs.
export function PolicyDetailPage() {
  const policy = useAtomValue(selectedPolicyAtom)
  const backToList = useSetAtom(selectedPolicyIdAtom)
  const openEdit = useSetAtom(openEditWizardAtom)
  const [tab, setTab] = useState<(typeof tabs)[number]>('Policy Details')
  const [menuOpen, setMenuOpen] = useState(false)

  if (!policy) return null

  const lead = policy.policyholders.find((h) => h.isLead)
  const leadName = lead?.name ?? policy.client.name

  return (
    <>
      <div className="crumbs">
        Home › <button className="link" onClick={() => backToList(null)}>Policies</button> › {policy.policyNumber}
      </div>

      <div className="page-head">
        <div>
          <h1>
            {policy.policyNumber}
            {policy.cancelled && <span className="tag danger">Cancelled</span>}
          </h1>
          <div className="muted">{leadName} · {policy.client.name} · {policy.scheme.name}</div>
        </div>

        <div className="menu">
          <button className="kebab" aria-label="Policy actions" onClick={() => setMenuOpen(!menuOpen)}>⋮</button>
          {menuOpen && (
            <ul onMouseLeave={() => setMenuOpen(false)}>
              <li><button onClick={() => { setMenuOpen(false); openEdit(policy) }}>Edit policy</button></li>
              <li><button disabled title="Not built yet">Cancel policy</button></li>
            </ul>
          )}
        </div>
      </div>

      <nav className="tabs">
        {tabs.map((t) => (
          <button key={t} className={t === tab ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>
        ))}
      </nav>

      {tab === 'Policy Details' && <DetailsTab policy={policy} />}
      {tab === 'Policy Excesses' && <ExcessTab policy={policy} />}
      {tab === 'Financial Excesses' && <FinancialTab policy={policy} />}
      {tab === 'Policy Involvements' && <InvolvementsTab policy={policy} />}
      {tab === 'Policyholder(s)/Drivers' && <PeopleTab policy={policy} />}
      {tab === 'Vehicles' && <VehiclesTab policy={policy} />}
      {tab === 'Documents' && (
        <Panel title="Documents">
          <Empty>No documents uploaded<br /><br /><button className="btn" disabled>Upload document</button></Empty>
        </Panel>
      )}
    </>
  )
}
