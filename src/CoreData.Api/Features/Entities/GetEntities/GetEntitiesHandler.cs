using CoreData.Api.Features.Entities.Shared;
using CoreData.Api.Shared.Cosmos;

namespace CoreData.Api.Features.Entities.GetEntities;

public sealed class GetEntitiesHandler(CosmosContainers cosmos)
{
    public async Task<GetEntitiesResponse> HandleAsync(GetEntitiesRequest request, CancellationToken ct)
    {
        var query = cosmos.Entity.GetItemLinqQueryable<EntityDocument>()
            .Where(e => e.Type == EntityDocument.DocumentType && e.Active);

        if (request.Role is not null)
            query = query.Where(e => e.Roles.Contains(request.Role));

        var documents = await query.OrderBy(e => e.Name).ToListAsync(ct);

        return GetEntitiesResponse.FromDocuments(documents);
    }
}
