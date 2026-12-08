using CoreData.Api.Features.Entities.Shared;
using CoreData.Api.Shared.Model;

namespace CoreData.Api.Features.Entities.CreateEntity;

// The new entity with its address ids, so the caller can select it and its addresses straight away.
public sealed record CreateEntityResponse
{
    public required string Id { get; init; }
    public required string Name { get; init; }
    public required IReadOnlyList<Address> Addresses { get; init; }

    public static CreateEntityResponse FromDocument(EntityDocument doc) => new()
    {
        Id = doc.Id,
        Name = doc.Name,
        Addresses = doc.Addresses,
    };
}
