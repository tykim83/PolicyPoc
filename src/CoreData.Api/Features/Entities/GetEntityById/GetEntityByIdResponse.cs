using CoreData.Api.Features.Entities.Shared;
using CoreData.Api.Shared;

namespace CoreData.Api.Features.Entities.GetEntityById;

public sealed record GetEntityByIdResponse
{
    public required string Id { get; init; }
    public required string Name { get; init; }
    public string? Phone { get; init; }
    public Address? Address { get; init; }
    public required IReadOnlyList<string> Roles { get; init; }
    public bool Active { get; init; }
    public DateTimeOffset CreatedAt { get; init; }
    public DateTimeOffset UpdatedAt { get; init; }

    public static GetEntityByIdResponse FromDocument(EntityDocument doc) => new()
    {
        Id = doc.Id,
        Name = doc.Name,
        Phone = doc.Phone,
        Address = doc.Address,
        Roles = doc.Roles,
        Active = doc.Active,
        CreatedAt = doc.CreatedAt,
        UpdatedAt = doc.UpdatedAt,
    };
}
