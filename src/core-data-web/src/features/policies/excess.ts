import type { Excess, ExcessCategory } from './policyTypes'

export const excessCategories: { key: ExcessCategory; label: string }[] = [
  { key: 'accidentalDamage', label: 'Accidental damage' },
  { key: 'glassReplacement', label: 'Glass replacement' },
  { key: 'glassRepair', label: 'Glass repair' },
  { key: 'fireAndTheft', label: 'Fire and theft' },
  { key: 'maliciousDamage', label: 'Malicious damage' },
  { key: 'contents', label: 'Contents' },
]

export type EffectivePart = { value: number | null; overridden: boolean }
export type EffectiveExcess = { compulsory: EffectivePart; voluntary: EffectivePart; total: number | null; overridden: boolean }

// For one person: each part (compulsory / voluntary) uses the override when set,
// otherwise the policy value. Total = compulsory + voluntary (null when neither is set).
export function effectiveExcess(policy: Excess, override: Excess | null): Record<ExcessCategory, EffectiveExcess> {
  const result = {} as Record<ExcessCategory, EffectiveExcess>

  for (const { key } of excessCategories) {
    const part = (name: 'compulsory' | 'voluntary'): EffectivePart => {
      const own = override?.[key]?.[name]
      return own != null ? { value: own, overridden: true } : { value: policy[key]?.[name] ?? null, overridden: false }
    }

    const compulsory = part('compulsory')
    const voluntary = part('voluntary')
    const anySet = compulsory.value != null || voluntary.value != null

    result[key] = {
      compulsory,
      voluntary,
      total: anySet ? (compulsory.value ?? 0) + (voluntary.value ?? 0) : null,
      overridden: compulsory.overridden || voluntary.overridden,
    }
  }

  return result
}

export const hasAnyValue = (excess: Excess | null | undefined) =>
  !!excess && Object.values(excess).some((a) => a?.compulsory != null || a?.voluntary != null)
