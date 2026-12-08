using CoreData.Api.Shared;

namespace CoreData.Api.Features.Entities.Shared;

// An organisation (insurer, broker, supplier...) as stored in the "entity" container (partition key = id).
// Every stored field is mapped, because CreateEntity writes the whole document.
public sealed record EntityDocument
{
    public const string DocumentType = "Entity";

    public required string Id { get; init; }
    public string Type { get; init; } = DocumentType;
    public string EntityType { get; init; } = "Organisation";
    public required string PartitionKey { get; init; }
    public string Tenant { get; init; } = "claims";
    public required string Name { get; init; }
    public string? Phone { get; init; }
    public Address? Address { get; init; }
    public IReadOnlyList<string> Roles { get; init; } = [];
    public IReadOnlyList<string> SupplierTypes { get; init; } = [];
    public bool Active { get; init; }

    // Audit. CreatedBy / UpdatedBy come later, from the user's token.
    public DateTimeOffset CreatedAt { get; init; }
    public DateTimeOffset UpdatedAt { get; init; }
}

public static class EntityRoles
{
    public const string Insurer = "Insurer";
    public const string Broker = "Broker";
    public const string ReInsurer = "ReInsurer";
    public const string Captive = "Captive";

    public static readonly string[] All = [Insurer, Broker, ReInsurer, Captive];
}
