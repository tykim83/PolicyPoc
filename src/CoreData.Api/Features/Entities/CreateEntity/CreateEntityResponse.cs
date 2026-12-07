using CoreData.Api.Features.Entities.Shared;
using CoreData.Api.Shared;

namespace CoreData.Api.Features.Entities.CreateEntity;

public sealed record CreateEntityResponse
{
    public required string Id { get; init; }
    public required string Name { get; init; }
    public string? Phone { get; init; }
    public Address? Address { get; init; }
    public required IReadOnlyList<string> Roles { get; init; }

    public static CreateEntityResponse FromDocument(EntityDocument doc) => new()
    {
        Id = doc.Id,
        Name = doc.Name,
        Phone = doc.Phone,
        Address = doc.Address,
        Roles = doc.Roles,
    };
}
