import { useAtomValue } from 'jotai'
import { SelectField, TextField } from '../../../../shared/ui/fields'
import { clientsAtom } from '../../../clients/clientAtoms'
import { clientTypeLabels } from '../../../clients/clientTypes'
import { useDraft, useDraftClient, wizardAtom } from '../wizardAtoms'

export function ClientStep() {
  const clients = useAtomValue(clientsAtom)
  const wizard = useAtomValue(wizardAtom)
  const { draft, update } = useDraft()
  const client = useDraftClient()
  const isEdit = wizard?.mode === 'edit'

  const pickClient = (clientId: string) => {
    const picked = clients.find((c) => c.id === clientId)
    const onlyScheme = picked?.schemes.length === 1 ? picked.schemes[0] : undefined
    update({
      clientId,
      schemeId: onlyScheme?.id ?? '',
      currency: onlyScheme?.currencies[0] ?? '',
      // Insurer client: it is the insurer. Otherwise an insurer is picked on the next step.
      insurerId: '',
    })
  }

  const pickScheme = (schemeId: string) => {
    const scheme = client?.schemes.find((s) => s.id === schemeId)
    update({ schemeId, currency: scheme?.currencies[0] ?? '' })
  }

  return (
    <>
      <h3>Client information</h3>
      <div className="grid">
        <SelectField
          label="Client"
          required
          wide
          value={draft.clientId}
          onChange={pickClient}
          options={clients.map((c) => ({ value: c.id, label: c.name }))}
          disabled={isEdit}
          hint={isEdit ? 'cannot change on edit' : undefined}
        />
        <TextField label="Client type" value={client ? clientTypeLabels[client.clientType] : ''} placeholder="From client" />
        <SelectField
          label="Scheme"
          required
          value={draft.schemeId}
          onChange={pickScheme}
          options={(client?.schemes ?? []).map((s) => ({ value: s.id, label: s.name }))}
          blank={client ? 'Select scheme' : 'Select a client first'}
          disabled={!client}
        />
      </div>
    </>
  )
}
