using CoreData.Api.Features.Entities.Shared;
using CoreData.Api.Shared.Model;

namespace CoreData.Api.Features.Entities.UpdateEntity;

public sealed record UpdateEntityResponse
{
    public required string Id { get; init; }
    public required string Name { get; init; }
    public required IReadOnlyList<Address> Addresses { get; init; }

    public static UpdateEntityResponse FromDocument(EntityDocument doc) => new()
    {
        Id = doc.Id,
        Name = doc.Name,
        Addresses = doc.Addresses,
    };
}
