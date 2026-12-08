using CoreData.Api.Shared.Model;

namespace CoreData.Api.Features.Entities.Shared;

// An organisation or a person (insurer, broker, policyholder...) as stored in the "entity" container (partition key = id).
// Every stored field is mapped, because Create/UpdateEntity write the whole document.
public sealed record EntityDocument
{
    public const string DocumentType = "Entity";

    public required string Id { get; init; }
    public string Type { get; init; } = DocumentType;
    public string EntityType { get; init; } = EntityTypes.Organisation;
    public required string PartitionKey { get; init; }
    public string Tenant { get; init; } = "claims";

    // Organisation name, or the person's full name ("Mr John Smith") so lists and policies can show it.
    public required string Name { get; init; }

    // Person only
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
    public IReadOnlyList<string> SupplierTypes { get; init; } = [];
    public bool Active { get; init; }

    // Audit. CreatedBy / UpdatedBy come later, from the user's token.
    public DateTimeOffset CreatedAt { get; init; }
    public DateTimeOffset UpdatedAt { get; init; }
}

public static class EntityTypes
{
    public const string Person = "Person";
    public const string Organisation = "Organisation";

    public static readonly string[] All = [Person, Organisation];
}

public static class EntityRoles
{
    public const string Insurer = "Insurer";
    public const string Broker = "Broker";
    public const string ReInsurer = "ReInsurer";
    public const string Captive = "Captive";
    public const string Policyholder = "Policyholder";

    public static readonly string[] All = [Insurer, Broker, ReInsurer, Captive, Policyholder];
}
