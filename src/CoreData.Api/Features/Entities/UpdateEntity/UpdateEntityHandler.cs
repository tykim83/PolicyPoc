using CoreData.Api.Features.Entities.Shared;
using CoreData.Api.Shared.Cosmos;
using CoreData.Api.Shared;
using Microsoft.Azure.Cosmos;

namespace CoreData.Api.Features.Entities.UpdateEntity;

public sealed class UpdateEntityHandler(CosmosContainers cosmos, TimeProvider time)
{
    public async Task<Result<UpdateEntityResponse>> HandleAsync(string id, EntityFormRequest request, CancellationToken ct)
    {
        // Point read: an entity's partition key is its id.
        var existing = await cosmos.Entity.TryReadAsync<EntityDocument>(id, id, ct);
        if (existing is null) return Result<UpdateEntityResponse>.NotFound();

        var clash = await cosmos.FindSameOrganisationAsync(request, exceptId: id, ct);
        if (clash is not null)
            return Result<UpdateEntityResponse>.Conflict("name", $"{clash.Name} already exists");

        // A policy points at addresses by id, so an address that is removed here
        // simply stops showing on those policies. Last save wins for now (see README).
        var document = request.ToDocument(id) with
        {
            SupplierTypes = existing.SupplierTypes,
            Active = existing.Active,
            CreatedAt = existing.CreatedAt,
            UpdatedAt = time.GetUtcNow(),
        };
        await cosmos.Entity.ReplaceItemAsync(document, id, new PartitionKey(id), cancellationToken: ct);

        return Result<UpdateEntityResponse>.Ok(UpdateEntityResponse.FromDocument(document));
    }
}
