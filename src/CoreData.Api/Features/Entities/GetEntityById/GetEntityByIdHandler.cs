using CoreData.Api.Features.Entities.Shared;
using CoreData.Api.Shared.Cosmos;

namespace CoreData.Api.Features.Entities.GetEntityById;

public sealed class GetEntityByIdHandler(CosmosContainers cosmos)
{
    // Point read: an entity's partition key is its id.
    public async Task<GetEntityByIdResponse?> HandleAsync(GetEntityByIdRequest request, CancellationToken ct)
    {
        var document = await cosmos.Entity.TryReadAsync<EntityDocument>(request.Id, request.Id, ct);
        return document is null ? null : GetEntityByIdResponse.FromDocument(document);
    }
}
