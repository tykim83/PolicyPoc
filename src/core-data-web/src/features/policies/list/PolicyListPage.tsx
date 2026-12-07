import { useSetAtom } from 'jotai'
import { openCreateWizardAtom } from '../wizard/wizardAtoms'
import { PolicyFilters } from './PolicyFilters'
import { PolicyList } from './PolicyList'

export function PolicyListPage() {
  const openCreate = useSetAtom(openCreateWizardAtom)

  return (
    <>
      <div className="crumbs">Home › Policies</div>
      <div className="page-head">
        <h1>Policies</h1>
        <button className="btn primary" onClick={() => openCreate()}>＋ Add New Policy</button>
      </div>
      <PolicyFilters />
      <PolicyList />
    </>
  )
}
