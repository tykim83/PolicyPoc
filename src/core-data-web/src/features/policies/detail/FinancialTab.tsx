import { formatMoney } from '../../../shared/format'
import { KeyValues, Panel } from '../../../shared/ui/layout'
import type { PolicyDetail } from '../policyTypes'

const yesNo = (value: boolean) => (value ? 'Yes' : 'No')

export function FinancialTab({ policy: p }: { policy: PolicyDetail }) {
  const money = (value: number | null) => formatMoney(value, p.currency ?? 'GBP')

  return (
    <Panel title="Financial">
      <KeyValues items={[
        ['Deductible', money(p.deductible)],
        ['Aggregate', money(p.aggregate)],
        ['Imprest', yesNo(p.imprest)],
        ...(p.imprest ? [['Imprest transaction limit', money(p.imprestTransactionLimit)] as [string, string]] : []),
        ['Associated refund account', yesNo(p.associatedRefundAccount)],
        ...(p.associatedRefundAccount ? [['Non ranking excess', money(p.nonRankingExcess)] as [string, string]] : []),
      ]} />
    </Panel>
  )
}
