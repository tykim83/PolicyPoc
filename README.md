# Core Data

Azure Function App (vertical slices) + Cosmos DB + React, all run by Aspire.
Policy is the only real area for now; Clients and Entities exist to feed the policy wizard.

## Run

```bash
dotnet run --project src/CoreData.AppHost
```

Open the dashboard link from the console, then the `web` resource.
First run pulls the Cosmos emulator image, so give it a few minutes.
Seed data in `seed/<container>/*.json` is upserted on every start.

`aspire run` needs Aspire CLI 13.6+; `dotnet run` always works.

## API

Everything is under `/api/v1`. A breaking change gets a new `v2/...` route in its own slice; v1 stays until clients move.

| | Route | |
|---|---|---|
| GET | `/policies` | filters: `policyType`, `classOfBusiness`, `search` (policy number) |
| GET | `/policies/{id}` | |
| POST | `/policies` | 201, 400, 409 number taken |
| PUT | `/policies/{id}` | 200, 400, 404, 409 number taken |
| GET | `/clients` | with their schemes |
| GET | `/entities` | `role` = `Insurer` / `Broker` / `ReInsurer` / `Captive` / `Policyholder` |
| GET | `/entities/{id}` | |
| POST | `/entities` | 201, 400, 409 if an organisation with that name and role exists |
| PUT | `/entities/{id}` | 200, 400, 404, 409 |

All errors are ProblemDetails. Validation errors name the field: `{ "errors": { "drivers[0].lastName": [...] } }`.
Unexpected errors are a 500 with a `traceId`.

## Data

Three Cosmos containers. A policy links to the others by id and keeps a copy of their names, so lists read one container.

```mermaid
classDiagram
    direction LR
    class client {
        pk: id
        id, name, clientType
        schemes: id, name, currencies
    }
    class policy {
        pk: clientId
        policyNumber, type, dates, financials
        client, scheme: id + name
        insurer, reInsurer, captive, brokers: entityId + name
        policyholders: entityId, name, isLead, addressIds, excessOverride
        drivers: person, addresses, excessOverride
        vehicles, excess
    }
    class entity {
        pk: id
        Person or Organisation
        name, phone, email, vulnerability
        roles: Insurer, Broker, ReInsurer, Captive, Policyholder
        addresses: id, locationType, region, start, end, lines
    }
    policy --> client : clientId
    policy --> entity : insurer, brokers... entityId
    policy --> entity : policyholders entityId + addressIds
```

Saving a policy (create and edit take the same body):

```mermaid
sequenceDiagram
    participant W as Wizard
    participant F as Func
    participant H as Handler
    participant C as Cosmos
    W->>F: POST /policies or PUT /policies/id
    F->>F: read body, validate (400)
    F->>H: HandleAsync(form)
    H->>C: client, insurer, re-insurer, captive, brokers (point reads)
    H->>C: policyholders (ReadMany, 1 call)
    Note over H: role is Policyholder and addressIds are its own (400)
    H->>C: policy number taken? (409)
    H->>C: create or replace
    H-->>F: Result
    F-->>W: 201 or 200 with id, policyNumber
```

Opening a policy is two reads: the policy by id, then its policyholders in one call, merged with only the ticked addresses.

## Policy rules

- Insurer client → it is the insurer. Any other client → pick an insurer.
- At least one policyholder (person or organisation). The policyholder is never the client.
- A policyholder is an entity, so one can be on many policies. The policy keeps which of its addresses apply and the excess:
  excess belongs to the policy, not the entity. The `name` copy is refreshed when the policy is saved.
- Everything with an address has a list of them (entities, named drivers): location type (Billing / Correspondence /
  Instructing / Depot), region, start and end date. Addresses keep their id across edits.
- Currency must be one of the scheme's. Year of account is Fleet only.
- Policy numbers are unique across all clients, case-insensitive.
- A vehicle can come off cover and back on, but the same registration can't be on cover twice at the same time.
- Client, scheme and the involved entities are stored as `{ id, name }`; the server looks the names up.
- The client can't change on edit (it's the partition key).
- Re-insurer and captive are optional, one each. Insurers, re-insurers, captives and brokers can be created on the spot in the wizard; they are saved straight away.
- The fields from the policy event mapping (jurisdiction, region, trigger date, vehicle use, aggregate, imprest, refund account…)
  are all optional for now. Which ones are required gets decided with the events.
  Imprest transaction limit is kept only when Imprest = Yes, non ranking excess only when Associated refund account = Yes.

## How a few things work

- **Unique policy numbers**: checked with a query across clients before saving (see "Must have before prod").
- **Concurrent edits**: last save wins for now (see ETag below).
- **Ids inside a policy**: policyholders, drivers and vehicles keep their id across edits; new ones get a GUID.
- **Audit**: `createdAt` / `updatedAt` on policies and entities.

## Layout

```
src/CoreData.Api/
  Features/<Area>/
    <Feature>/      Func, Request, Response, Handler, Validator (unless it uses the area's shared one)
    Shared/         used by more than one feature of the area
    <Area>Features.cs   DI registration
  Shared/           used by every area: Cosmos, Http (ProblemDetails, middleware), Result
src/core-data-web/src/
  app/  features/<area>/  shared/
```

## Conventions

- Func = HTTP only: reads route, query and body, validates, maps to the request. Handler = the work, returns `Result<T>` when it can fail for a business reason.
- Requests/responses are records with `init`; mapping is a static `From…` method. No inheritance: when two
  features take the same body they share one request in `Shared` (`PolicyFormRequest` for create/update policy).
- Share rules, repeat shapes. Move code to `Shared` when a second feature needs the same rule, not because it looks similar.
- Front end: server data in async Jotai atoms (`atomWithRefresh` after a save), UI state in plain atoms.

New feature: add `Features/<Area>/<Feature>/`, register it in `<Area>Features.cs`.

## Must have before SMK / UAT

- **Auth**: every function is anonymous. Add Entra ID and role checks on writes.
- **Audit by user**: add `createdBy` / `updatedBy` from the token's name.
- **Tests**: none yet. Validators and handlers unit-test as they are; integration tests can use the Aspire emulator.
- **Logging**: only unhandled errors are logged.

## Must have before prod

- **ETag**: two people editing the same policy → the second save silently overwrites the first.
  Return the Cosmos `_etag` as the `ETag` header on GET, require `If-Match` on PUT (428 without it,
  412 when stale) and pass it to Cosmos as `IfMatchEtag`.
- **Policy number race**: two saves of the same new number at the same moment can both pass the check.
  Fix: a reservation document per number (id = the number, one shared partition); Cosmos rejects the second insert.
- **Tenant**: documents have `tenant` but no query filters on it. Take it from the token and filter everywhere.
- **Paging**: lists return everything. Add `pageSize` + Cosmos continuation token.
- **Search**: only matches the policy number. The wizard loads every policyholder into one dropdown: needs a search endpoint.
- **Entity edits**: changing a policyholder changes it on all its policies, last save wins (same as policies, see ETag).
- **Vehicles and drivers inside the policy**: fine for ~100 vehicles (a Cosmos document is max 2 MB, each save rewrites it).
  For bigger fleets: one document per vehicle in the policy container (same partition, saved with the policy in a
  TransactionalBatch), vehicle endpoints with paging, CSV import. Drivers: make them entities like policyholders.
- **Cross-partition reads**: get/update policy by id query across clients. Fine now; at scale route by client
  or keep an id → client lookup.

## Not built yet

Client / Entity / Metadata screens, cancel policy, documents, the mockup's "Other details", postcode and registration lookups.
