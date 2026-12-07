import { useAtomValue, useSetAtom } from 'jotai'
import { activeSectionAtom, navigateAtom, sections, type Section } from './navigationAtoms'

const icons: Record<Section, string> = {
  Client: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0',
  Policy: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',
  Entity: 'M4 21V7l8-4 8 4v14M9 21v-6h6v6M8 10h.01M12 10h.01M16 10h.01',
  Metadata: 'M4 6h16M4 12h16M4 18h10',
}

export function TopMenu() {
  const active = useAtomValue(activeSectionAtom)
  const navigate = useSetAtom(navigateAtom)

  return (
    <nav className="top-menu">
      {sections.map((section) => (
        <button
          key={section}
          className={section === active ? 'active' : ''}
          onClick={() => navigate(section)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={icons[section]} />
          </svg>
          {section}
        </button>
      ))}
    </nav>
  )
}
