import { useAtomValue } from 'jotai'
import { PoliciesPage } from '../features/policies/PoliciesPage'
import { activeSectionAtom } from './navigationAtoms'
import { TopMenu } from './TopMenu'

export function AppShell() {
  const section = useAtomValue(activeSectionAtom)

  return (
    <>
      <header className="app-header">
        <span className="logo-dot" />
        <div className="logo">
          ClaimPilot
          <small>Core Data</small>
        </div>
      </header>

      <div className="app-body">
        <aside className="side-rail" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className={i === 1 ? 'active' : ''} />
          ))}
        </aside>

        <main className="app-main">
          <TopMenu />
          {section === 'Policy' ? <PoliciesPage /> : <ComingSoon section={section} />}
        </main>
      </div>
    </>
  )
}

function ComingSoon({ section }: { section: string }) {
  return (
    <div className="card coming-soon">
      <h2>{section}</h2>
      <p className="muted">Not built yet – only Policy is wired up in this PoC.</p>
    </div>
  )
}
