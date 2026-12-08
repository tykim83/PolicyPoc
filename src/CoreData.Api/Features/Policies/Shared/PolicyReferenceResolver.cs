using CoreData.Api.Features.Clients.Shared;
using CoreData.Api.Features.Clients;
using CoreData.Api.Features.Entities.Shared;
using CoreData.Api.Features.Entities;
using CoreData.Api.Shared.Cosmos;
using FluentValidation.Results;

namespace CoreData.Api.Features.Policies.Shared;

// Client, scheme and the involved entities as they will be stored on the policy.
public sealed record PolicyReferences(
    ClientRef Client,
    SchemeRef Scheme,
    string ClientType,
    EntityRef? Insurer,
    EntityRef? ReInsurer,
    EntityRef? Captive,
    IReadOnlyList<EntityRef> Brokers,
    IReadOnlyDictionary<string, EntityDocument> Policyholders);

// Checks the form against the other containers and builds the { id, name } references.
// Policyholders: the entity must exist with the Policyholder role, and the selected addresses must be its own.
// Shared by CreatePolicy and UpdatePolicy.
public sealed class PolicyReferenceResolver(CosmosContainers cosmos)
{
    public async Task<(PolicyReferences? References, List<ValidationFailure> Errors)> ResolveAsync(PolicyFormRequest form, CancellationToken ct)
    {
        var errors = new List<ValidationFailure>();

        var client = await cosmos.Client.TryReadAsync<ClientDocument>(form.ClientId, form.ClientId, ct);
        if (client is null)
        {
            errors.Add(new("clientId", "Client not found"));
            return (null, errors);
        }

        var scheme = client.Schemes.FirstOrDefault(s => s.Id == form.SchemeId);
        if (scheme is null)
            errors.Add(new("schemeId", "Scheme not found for this client"));
        else if (form.Currency is null || !scheme.Currencies.Contains(form.Currency))
            errors.Add(new("currency", $"Currency must be one of the scheme's: {string.Join(", ", scheme.Currencies)}"));

        // When the client is an insurer, it is the insurer; otherwise an insurer is picked.
        var clientIsInsurer = client.ClientType == PolicyLookups.InsurerClientType;

        EntityRef? insurer = null;
        if (clientIsInsurer && form.InsurerId is not null)
            errors.Add(new("insurerId", "The client is the insurer, so no insurer is needed"));
        else if (!clientIsInsurer && form.InsurerId is null)
            errors.Add(new("insurerId", "Select an insurer"));
        else if (form.InsurerId is not null)
            insurer = await ReadEntityAsync(form.InsurerId, EntityRoles.Insurer, "insurerId", errors, ct);

        var reInsurer = form.ReInsurerId is null ? null : await ReadEntityAsync(form.ReInsurerId, EntityRoles.ReInsurer, "reInsurerId", errors, ct);
        var captive = form.CaptiveId is null ? null : await ReadEntityAsync(form.CaptiveId, EntityRoles.Captive, "captiveId", errors, ct);

        var brokers = new List<EntityRef>();
        for (var i = 0; i < form.BrokerIds.Count; i++)
        {
            var broker = await ReadEntityAsync(form.BrokerIds[i], EntityRoles.Broker, $"brokerIds[{i}]", errors, ct);
            if (broker is not null) brokers.Add(broker);
        }

        var policyholders = await ReadPolicyholdersAsync(form.Policyholders, errors, ct);

        if (errors.Count > 0) return (null, errors);

        var references = new PolicyReferences(
            new ClientRef(client.Id, client.Name),
            new SchemeRef(scheme!.Id, scheme.Name),
            client.ClientType,
            insurer,
            reInsurer,
            captive,
            brokers,
            policyholders);

        return (references, errors);
    }

    private async Task<Dictionary<string, EntityDocument>> ReadPolicyholdersAsync(IReadOnlyList<Policyholder> holders, List<ValidationFailure> errors, CancellationToken ct)
    {
        // One call for all of them.
        var entities = (await cosmos.Entity.ReadManyByIdAsync<EntityDocument>(holders.Select(h => h.EntityId), ct))
            .Where(e => e.Roles.Contains(EntityRoles.Policyholder))
            .ToDictionary(e => e.Id);

        for (var i = 0; i < holders.Count; i++)
        {
            if (!entities.TryGetValue(holders[i].EntityId, out var entity))
            {
                errors.Add(new($"policyholders[{i}].entityId", "Policyholder not found"));
                continue;
            }

            var ownAddressIds = entity.Addresses.Select(a => a.Id).ToHashSet();
            if (holders[i].AddressIds.Any(id => !ownAddressIds.Contains(id)))
                errors.Add(new($"policyholders[{i}].addressIds", $"An address does not belong to {entity.Name}"));
        }

        return entities;
    }

    private async Task<EntityRef?> ReadEntityAsync(string id, string role, string field, List<ValidationFailure> errors, CancellationToken ct)
    {
        var entity = await cosmos.Entity.TryReadAsync<EntityDocument>(id, id, ct);

        if (entity is null || !entity.Roles.Contains(role))
        {
            errors.Add(new(field, $"{role} not found"));
            return null;
        }

        return new EntityRef(entity.Id, entity.Name);
    }
}
