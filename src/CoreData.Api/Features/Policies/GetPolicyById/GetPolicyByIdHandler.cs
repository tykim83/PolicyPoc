using CoreData.Api.Features.Policies.Shared;
using CoreData.Api.Shared.Cosmos;

namespace CoreData.Api.Features.Policies.GetPolicyById;

public sealed class GetPolicyByIdHandler(CosmosContainers cosmos)
{
    // The route only has the id, not the partition key (client id),
    // so this is a cross-partition query rather than a point read.
    public async Task<GetPolicyByIdResponse?> HandleAsync(GetPolicyByIdRequest request, CancellationToken ct)
    {
        var documents = await cosmos.Policy.GetItemLinqQueryable<PolicyDocument>()
            .Where(p => p.Type == PolicyDocument.DocumentType && p.Id == request.Id)
            .ToListAsync(ct);

        var document = documents.SingleOrDefault();
        return document is null ? null : GetPolicyByIdResponse.FromDocument(document);
    }
}
