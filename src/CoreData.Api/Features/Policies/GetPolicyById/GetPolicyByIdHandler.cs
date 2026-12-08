using CoreData.Api.Features.Entities.Shared;
using CoreData.Api.Features.Policies.Shared;
using CoreData.Api.Shared.Cosmos;

namespace CoreData.Api.Features.Policies.GetPolicyById;

public sealed class GetPolicyByIdHandler(CosmosContainers cosmos)
{
    public async Task<GetPolicyByIdResponse?> HandleAsync(GetPolicyByIdRequest request, CancellationToken ct)
    {
        // The route only has the id, not the partition key (client id),
        // so this is a cross-partition query rather than a point read.
        var documents = await cosmos.Policy.GetItemLinqQueryable<PolicyDocument>()
            .Where(p => p.Type == PolicyDocument.DocumentType && p.Id == request.Id)
            .ToListAsync(ct);

        var document = documents.SingleOrDefault();
        if (document is null) return null;

        // The policyholders' details and addresses live on their entities: one read for all of them.
        var policyholders = await cosmos.Entity.ReadManyByIdAsync<EntityDocument>(document.Policyholders.Select(h => h.EntityId), ct);

        return GetPolicyByIdResponse.FromDocument(document, policyholders.ToDictionary(e => e.Id));
    }
}
