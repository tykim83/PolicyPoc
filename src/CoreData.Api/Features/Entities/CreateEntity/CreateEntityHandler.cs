using CoreData.Api.Features.Entities.Shared;
using CoreData.Api.Shared.Cosmos;
using CoreData.Api.Shared;
using Microsoft.Azure.Cosmos;

namespace CoreData.Api.Features.Entities.CreateEntity;

public sealed class CreateEntityHandler(CosmosContainers cosmos, TimeProvider time)
{
    public async Task<Result<CreateEntityResponse>> HandleAsync(EntityFormRequest request, CancellationToken ct)
    {
        var clash = await cosmos.FindSameOrganisationAsync(request, exceptId: null, ct);
        if (clash is not null)
            return Result<CreateEntityResponse>.Conflict("name", $"{clash.Name} already exists – select it from the list");

        var now = time.GetUtcNow();
        var document = request.ToDocument(Guid.NewGuid().ToString()) with { CreatedAt = now, UpdatedAt = now };
        await cosmos.Entity.CreateItemAsync(document, new PartitionKey(document.PartitionKey), cancellationToken: ct);

        return Result<CreateEntityResponse>.Ok(CreateEntityResponse.FromDocument(document));
    }
}
