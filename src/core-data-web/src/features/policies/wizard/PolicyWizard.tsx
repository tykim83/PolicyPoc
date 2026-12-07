import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { Suspense, useState } from 'react'
import { ApiError } from '../../../shared/http'
import { createPolicy, updatePolicy } from '../policyApi'
import { policiesQueryAtom, selectedPolicyAtom, selectedPolicyIdAtom } from '../policyAtoms'
import { steps, toForm, validateStep, type PolicyDraft } from './policyDraft'
import { ClientStep } from './steps/ClientStep'
import { ExcessesStep } from './steps/ExcessesStep'
import { InvolvementsStep } from './steps/InvolvementsStep'
import { PeopleStep } from './steps/PeopleStep'
import { PolicyDetailsStep } from './steps/PolicyDetailsStep'
import { ReviewStep } from './steps/ReviewStep'
import { VehiclesStep } from './steps/VehiclesStep'
import { draftAtom, stepAtom, useDraftClient, wizardAtom } from './wizardAtoms'

const stepViews = [ClientStep, PolicyDetailsStep, InvolvementsStep, PeopleStep, VehiclesStep, ExcessesStep, ReviewStep]

// Add / Edit policy: a 7-step modal. Both modes post the same form (PolicyForm).
export function PolicyWizard() {
  const [wizard, setWizard] = useAtom(wizardAtom)
  const [step, setStep] = useAtom(stepAtom)
  const draft = useAtomValue(draftAtom)
  const client = useDraftClient()
  const refreshList = useSetAtom(policiesQueryAtom)
  const refreshDetail = useSetAtom(selectedPolicyAtom)
  const openPolicy = useSetAtom(selectedPolicyIdAtom)
  // The error is remembered with the draft it was about: any change to the form hides it.
  const [failure, setFailure] = useState<{ message: string; draft: PolicyDraft } | null>(null)
  const error = failure?.draft === draft ? failure.message : null
  const setError = (message: string | null) => setFailure(message ? { message, draft } : null)
  const [saving, setSaving] = useState(false)

  if (!wizard) return null
  const isLast = step === steps.length - 1
  const StepView = stepViews[step]

  const go = (direction: 1 | -1) => {
    setError(null)
    if (direction === 1) {
      const problem = validateStep(step, draft, client)
      if (problem) return setError(problem)
    }
    setStep((current) => current + direction)
  }

  const save = async () => {
    setSaving(true)
    setError(null)
    try {
      const form = toForm(draft)
      const saved = wizard.mode === 'create' ? await createPolicy(form) : await updatePolicy(wizard.policyId, form, wizard.etag)
      refreshList()
      if (wizard.mode === 'edit') refreshDetail()
      openPolicy(saved.id)
      setWizard(null)
    } catch (e) {
      // 412: someone else saved first. Reload the policy so the next Edit starts from their version.
      if (e instanceof ApiError && e.status === 412) refreshDetail()
      setError(e instanceof ApiError ? e.message : 'Could not save the policy')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="overlay">
      <div className="modal" role="dialog" aria-modal="true">
        <header className="modal-head">
          <h2>{wizard.mode === 'create' ? 'Add new policy' : `Edit policy ${wizard.policyNumber}`}</h2>
          <button className="close" onClick={() => setWizard(null)} aria-label="Close">×</button>
        </header>

        <ol className="stepper">
          {steps.map((name, i) => (
            <li key={name} className={i < step ? 'done' : i === step ? 'current' : ''}>{i + 1}. {name}</li>
          ))}
        </ol>

        <div className="modal-body">
          {/* Steps 3+ load insurers/brokers the first time: only the body waits, not the whole modal. */}
          <Suspense fallback={<p className="muted">Loading…</p>}>
            <StepView />
          </Suspense>
        </div>

        <footer className="modal-foot">
          <button className="btn" style={{ visibility: step ? 'visible' : 'hidden' }} onClick={() => go(-1)}>Back</button>
          <div className="row">
            {error && <span className="error">{error}</span>}
            {isLast ? (
              <button className="btn primary" disabled={saving} onClick={save}>
                {saving ? 'Saving…' : wizard.mode === 'create' ? 'Add policy' : 'Save changes'}
              </button>
            ) : (
              <button className="btn primary" onClick={() => go(1)}>Next</button>
            )}
          </div>
        </footer>
      </div>
    </div>
  )
}
