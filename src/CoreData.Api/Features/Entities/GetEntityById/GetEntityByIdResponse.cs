using CoreData.Api.Features.Entities.Shared;
using CoreData.Api.Shared.Model;

namespace CoreData.Api.Features.Entities.GetEntityById;

public sealed record GetEntityByIdResponse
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
    public bool Active { get; init; }
    public DateTimeOffset CreatedAt { get; init; }
    public DateTimeOffset UpdatedAt { get; init; }

    public static GetEntityByIdResponse FromDocument(EntityDocument doc) => new()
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
        Active = doc.Active,
        CreatedAt = doc.CreatedAt,
        UpdatedAt = doc.UpdatedAt,
    };
}
