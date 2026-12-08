using CoreData.Api.Features.Entities.Shared;
using CoreData.Api.Shared.Model;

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
    public required string EntityType { get; init; }
    public required string Name { get; init; }
    public string? Title { get; init; }
    public string? FirstName { get; init; }
    public string? MiddleName { get; init; }
    public string? LastName { get; init; }
    public DateOnly? DateOfBirth { get; init; }
    public Vulnerability? Vulnerability { get; init; }
    public string? Email { get; init; }
    public string? Phone { get; init; }
    public required IReadOnlyList<Address> Addresses { get; init; }
    public required IReadOnlyList<string> Roles { get; init; }

    public static EntityItem FromDocument(EntityDocument doc) => new()
    {
        Id = doc.Id,
        EntityType = doc.EntityType,
        Name = doc.Name,
        Title = doc.Title,
        FirstName = doc.FirstName,
        MiddleName = doc.MiddleName,
        LastName = doc.LastName,
        DateOfBirth = doc.DateOfBirth,
        Vulnerability = doc.Vulnerability,
        Email = doc.Email,
        Phone = doc.Phone,
        Addresses = doc.Addresses,
        Roles = doc.Roles,
    };
}
