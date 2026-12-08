import { useAtom } from 'jotai'
import { useEffect, useState } from 'react'
import { SelectField, TextField } from '../../../shared/ui/fields'
import { filtersAtom } from '../policyAtoms'
import { classesOfBusiness, policyTypes } from '../../../shared/constants/picklists'

export function PolicyFilters() {
  const [filters, setFilters] = useAtom(filtersAtom)
  const [search, setSearch] = useState(filters.search)

  // Wait until the user stops typing before refetching.
  useEffect(() => {
    const timer = setTimeout(() => setFilters((f) => ({ ...f, search })), 300)
    return () => clearTimeout(timer)
  }, [search, setFilters])

  return (
    <div className="filters">
      <SelectField
        label="Policy type"
        value={filters.policyType}
        onChange={(policyType) => setFilters((f) => ({ ...f, policyType }))}
        options={policyTypes}
        blank="All"
      />
      <SelectField
        label="Class of business"
        value={filters.classOfBusiness}
        onChange={(classOfBusiness) => setFilters((f) => ({ ...f, classOfBusiness }))}
        options={classesOfBusiness}
        blank="All"
      />
      <TextField label="Policy number" value={search} onChange={setSearch} placeholder="Search…" wide />
    </div>
  )
}
