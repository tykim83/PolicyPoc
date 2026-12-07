import { atom } from 'jotai'
import { selectedPolicyIdAtom } from '../features/policies/policyAtoms'

export const sections = ['Client', 'Policy', 'Entity', 'Metadata'] as const
export type Section = (typeof sections)[number]

export const activeSectionAtom = atom<Section>('Policy')

// Clicking a menu item always lands on that section's list page.
export const navigateAtom = atom(null, (_get, set, section: Section) => {
  set(selectedPolicyIdAtom, null)
  set(activeSectionAtom, section)
})
