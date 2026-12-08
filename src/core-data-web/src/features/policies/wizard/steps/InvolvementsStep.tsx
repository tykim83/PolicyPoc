import { removeAt, replaceAt } from '../../../../shared/lists'
import { Info } from '../../../../shared/ui/layout'
import { EntityPicker } from '../../../entities/EntityPicker'
import { isInsurerClient } from '../policyDraft'
import { useDraft, useDraftClient } from '../wizardAtoms'

// Insurer, re-insurer, captive and brokers: pick from the Entity master list, or create a new one on the spot.
export function InvolvementsStep() {
  const { draft, update } = useDraft()
  const client = useDraftClient()

  return (
    <>
      <h3>Insurer <i className="hint">only when the client type is not Insurer</i></h3>
      {isInsurerClient(client) ? (
        <Info>Client type is <b>Insurer</b> – the insurer is <b>{client?.name}</b>.</Info>
      ) : (
        <div className="card">
          <EntityPicker role="Insurer" value={draft.insurerId} onChange={(insurerId) => update({ insurerId })} />
        </div>
      )}

      <h3>Re-insurer <i className="hint">optional</i></h3>
      <div className="card">
        <EntityPicker role="ReInsurer" required={false} value={draft.reInsurerId} onChange={(reInsurerId) => update({ reInsurerId })} />
      </div>

      <h3>Captive <i className="hint">optional</i></h3>
      <div className="card">
        <EntityPicker role="Captive" required={false} value={draft.captiveId} onChange={(captiveId) => update({ captiveId })} />
      </div>

      <h3>Brokers <i className="hint">optional · zero or more</i></h3>
      {draft.brokerIds.length === 0 && <p className="muted">No brokers.</p>}
      {draft.brokerIds.map((brokerId, i) => (
        <div className="card" key={i}>
          <div className="card-head">
            <span>Broker {i + 1}</span>
            <button className="btn small danger" onClick={() => update({ brokerIds: removeAt(draft.brokerIds, i) })}>Remove</button>
          </div>
          <EntityPicker
            role="Broker"
            value={brokerId}
            onChange={(id) => update({ brokerIds: replaceAt(draft.brokerIds, i, id) })}
            excludeIds={draft.brokerIds}
          />
        </div>
      ))}
      <button className="btn" onClick={() => update({ brokerIds: [...draft.brokerIds, ''] })}>＋ Add broker</button>
    </>
  )
}
