using CoreData.Api.Features.Entities.Shared;
using CoreData.Api.Shared.Cosmos;
using CoreData.Api.Shared;
using Microsoft.Azure.Cosmos;

namespace CoreData.Api.Features.Entities.CreateEntity;

public sealed class CreateEntityHandler(CosmosContainers cosmos, TimeProvider time)
{
    public async Task<Result<CreateEntityResponse>> HandleAsync(CreateEntityRequest request, CancellationToken ct)
    {
        // Same name with the same role already exists → pick that one instead of creating a duplicate.
        var name = request.Name.Trim();
        var sameName = await cosmos.Entity.GetItemLinqQueryable<EntityDocument>()
            .Where(e => e.Type == EntityDocument.DocumentType && e.Active)
            .Where(e => e.Name.Equals(name, StringComparison.OrdinalIgnoreCase))
            .ToListAsync(ct);

        var clash = sameName.FirstOrDefault(e => e.Roles.Intersect(request.Roles).Any());
        if (clash is not null)
            return Result<CreateEntityResponse>.Conflict("name", $"{clash.Name} already exists – select it from the list");

        var now = time.GetUtcNow();
        var document = request.ToDocument(Guid.NewGuid().ToString()) with { CreatedAt = now, UpdatedAt = now };
        await cosmos.Entity.CreateItemAsync(document, new PartitionKey(document.PartitionKey), cancellationToken: ct);

        return Result<CreateEntityResponse>.Ok(CreateEntityResponse.FromDocument(document));
    }
}
