import { useAtomValue } from 'jotai'
import { Suspense } from 'react'
import { PolicyDetailPage } from './detail/PolicyDetailPage'
import { PolicyListPage } from './list/PolicyListPage'
import { selectedPolicyIdAtom } from './policyAtoms'
import { PolicyWizard } from './wizard/PolicyWizard'
import { wizardAtom } from './wizard/wizardAtoms'

// List, or the full-page detail of one policy. The Add/Edit wizard opens on top of either.
export function PoliciesPage() {
  const selectedId = useAtomValue(selectedPolicyIdAtom)
  const wizard = useAtomValue(wizardAtom)

  return (
    <section>
      <Suspense fallback={<div className="card muted">Loading…</div>}>
        {selectedId ? <PolicyDetailPage /> : <PolicyListPage />}
      </Suspense>

      {wizard && (
        <Suspense fallback={null}>
          <PolicyWizard />
        </Suspense>
      )}
    </section>
  )
}
