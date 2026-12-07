using CoreData.Api.Features.Entities.Shared;
using CoreData.Api.Shared;

namespace CoreData.Api.Features.Entities.GetEntities;

public sealed record GetEntitiesResponse
{
    public required IReadOnlyList<EntityItem> Items { get; init; }

    public static GetEntitiesResponse FromDocuments(IEnumerable<EntityDocument> documents) => new()
    {
        Items = documents.Select(EntityItem.FromDocument).ToList(),
    };
}

public sealed record EntityItem
{
    public required string Id { get; init; }
    public required string Name { get; init; }
    public string? Phone { get; init; }
    public Address? Address { get; init; }
    public required IReadOnlyList<string> Roles { get; init; }

    public static EntityItem FromDocument(EntityDocument doc) => new()
    {
        Id = doc.Id,
        Name = doc.Name,
        Phone = doc.Phone,
        Address = doc.Address,
        Roles = doc.Roles,
    };
}
