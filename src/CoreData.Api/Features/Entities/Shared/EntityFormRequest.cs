using CoreData.Api.Shared.Model;

namespace CoreData.Api.Features.Entities.Shared;

// The request of both CreateEntity and UpdateEntity (POST and PUT /entities); Update gets the id from the route.
public sealed record EntityFormRequest
{
    public string EntityType { get; init; } = EntityTypes.Organisation;
    public string? Name { get; init; }                  // Organisation only; a person's name is built from the parts

    public string? Title { get; init; }
    public string? FirstName { get; init; }
    public string? MiddleName { get; init; }
    public string? LastName { get; init; }
    public DateOnly? DateOfBirth { get; init; }
    public Vulnerability? Vulnerability { get; init; }

    public string? Email { get; init; }
    public string? Phone { get; init; }
    public IReadOnlyList<Address> Addresses { get; init; } = [];
    public IReadOnlyList<string> Roles { get; init; } = [];

    public bool IsPerson => EntityType == EntityTypes.Person;

    // Person fields are dropped for an organisation. Addresses keep their id; new ones get one.
    public EntityDocument ToDocument(string id) => new()
    {
        Id = id,
        PartitionKey = id,
        EntityType = EntityType,
        Name = IsPerson ? FullName() : Name!.Trim(),
        Title = IsPerson ? Title : null,
        FirstName = IsPerson ? FirstName?.Trim() : null,
        MiddleName = IsPerson ? MiddleName?.Trim() : null,
        LastName = IsPerson ? LastName?.Trim() : null,
        DateOfBirth = IsPerson ? DateOfBirth : null,
        Vulnerability = IsPerson ? Vulnerability : null,
        Email = Email?.Trim(),
        Phone = Phone?.Trim(),
        Addresses = Address.WithIds(Addresses),
        Roles = Roles.Distinct().ToList(),
        Active = true,
    };

    // "Mr John Smith"
    private string FullName() =>
        string.Join(' ', new[] { Title, FirstName, MiddleName, LastName }.Where(p => !string.IsNullOrWhiteSpace(p)).Select(p => p!.Trim()));
}
