import { formatDate, formatMoney } from '../../../shared/format'
import { Accordion, Empty, KeyValues, Panel } from '../../../shared/ui/layout'
import type { PolicyDetail, Vehicle } from '../policyTypes'

const yesNo = (value: boolean) => (value ? 'Yes' : 'No')

export function VehiclesTab({ policy }: { policy: PolicyDetail }) {
  return (
    <Panel title="Vehicles">
      {policy.vehicles.length === 0 ? (
        <Empty>No vehicles on this policy</Empty>
      ) : (
        policy.vehicles.map((v, i) => (
          <Accordion
            key={v.id}
            open={i === 0}
            title={[v.registration, v.make, v.model].filter(Boolean).join(' – ')}
            tags={[v.vehicleType, isOnCover(v) ? 'On cover' : 'Off cover'].filter((t): t is string => !!t)}
          >
            <KeyValues items={[
              ['Registration', v.registration],
              ['Registration date', formatDate(v.registrationDate)],
              ['Registered owner', v.registeredOwner],
              ['Vehicle type', v.vehicleType],
              ['Make', v.make],
              ['Model', v.model],
              ['Fuel type', v.fuel],
              ['Vehicle value', formatMoney(v.value, policy.currency ?? 'GBP')],
              ['Annual mileage', v.annualMileage?.toLocaleString('en-GB')],
              ['Current mileage', v.currentMileage?.toLocaleString('en-GB')],
              ['Date cover started', formatDate(v.startDate)],
              ['Date cover ended', formatDate(v.endDate)],
            ]} />
            <details className="show-more">
              <summary>Show more</summary>
              <KeyValues items={[
                ['Security device', v.securityDevice ?? 'None'],
                ['Tracking device fitted', yesNo(v.trackingFitted)],
                ['Garaged overnight', yesNo(v.garagedOvernight)],
                ['Left-hand drive', yesNo(v.leftHandDrive)],
                ['Trailer attached', yesNo(v.trailerAttached)],
                ['Hazardous goods carried', yesNo(v.hazardousGoods)],
                ['Carries signage', yesNo(v.carriesSignage)],
                ['Modifications', v.modifications ?? 'None'],
                ['Notes', v.notes],
              ]} />
            </details>
          </Accordion>
        ))
      )}
    </Panel>
  )
}

// Today falls inside the vehicle's cover dates (no end date = still on cover).
function isOnCover(v: Vehicle): boolean {
  const today = new Date().toISOString().slice(0, 10)
  return (!v.startDate || v.startDate <= today) && (!v.endDate || v.endDate >= today)
}
