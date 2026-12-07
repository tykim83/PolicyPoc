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
| GET | `/policies/{id}` | returns an `ETag` header |
| POST | `/policies` | 201, 400, 409 number taken |
| PUT | `/policies/{id}` | needs `If-Match`: 428 without it, 412 if someone saved first |
| GET | `/clients` | with their schemes |
| GET | `/entities` | `role` = `Insurer` / `Broker` |
| GET | `/entities/{id}` | |
| POST | `/entities` | 409 if the name already exists with that role |

All errors are ProblemDetails. Validation errors name the field: `{ "errors": { "drivers[0].lastName": [...] } }`.
Unexpected errors are a 500 with a `traceId`.

## Policy rules

- Insurer client → it is the insurer. Any other client → pick an insurer.
- At least one policyholder (person or organisation). The policyholder is never the client.
- Currency must be one of the scheme's. Year of account is Fleet only.
- Policy numbers are unique across all clients, case-insensitive.
- Client, scheme, insurer and brokers are stored as `{ id, name }`; the server looks the names up.
- The client can't change on edit (it's the partition key).
- Insurers/brokers can be created on the spot in the wizard. They are saved straight away.

## How a few things work

- **Unique policy numbers**: Cosmos unique keys only work inside one partition, so each number has a
  reservation document (`partitionKey: "policy-numbers"`, id = the number). A second insert with the same id fails,
  even when two saves arrive together.
- **Concurrent edits**: optimistic, using the Cosmos `_etag` as the HTTP ETag.
- **Person ids**: policyholders and drivers keep their id across edits; new ones get a GUID.
- **Audit**: `createdAt` / `updatedAt` on policies and entities.

## Layout

```
src/CoreData.Api/
  Features/<Area>/
    <Feature>/      Func, Request, Response, Handler, Validator
    Shared/         used by more than one feature of the area
    <Area>Features.cs   DI registration
  Shared/           used by every area: Cosmos, Http (ProblemDetails, middleware), Result
src/core-data-web/src/
  app/  features/<area>/  shared/
```

## Conventions

- Func = HTTP only. Handler = the work, returns `Result<T>` when it can fail for a business reason.
- Requests/responses are records with `init`; mapping is a static `From…` method.
- Share rules, repeat shapes. Move code to `Shared` when a second feature needs the same rule, not because it looks similar.
- Front end: server data in async Jotai atoms (`atomWithRefresh` after a save), UI state in plain atoms.

New feature: add `Features/<Area>/<Feature>/`, register it in `<Area>Features.cs`.

## Before production

- **Auth**: every function is anonymous. Add Entra ID and role checks on writes.
- **Tenant**: documents have `tenant` but no query filters on it. Take it from the token and filter everywhere.
- **Audit by user**: add `createdBy` / `updatedBy` from the token's name.
- **Paging**: lists return everything. Add `pageSize` + Cosmos continuation token.
- **Search**: only matches the policy number.
- **Tests**: none yet. Validators and handlers unit-test as they are; integration tests can use the Aspire emulator.
- **Logging**: only unhandled errors are logged.
- **Cross-partition reads**: get/update policy by id query across clients. Fine now; at scale route by client
  or keep an id → client lookup.

## Not built yet

Client / Entity / Metadata screens, cancel policy, documents, the mockup's "Other details", postcode and registration lookups.
