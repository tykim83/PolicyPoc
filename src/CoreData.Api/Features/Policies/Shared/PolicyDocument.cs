using CoreData.Api.Shared;

namespace CoreData.Api.Features.Policies.Shared;

// The policy as stored in the "policy" container (partition key = client id).
// Shared by every Policies feature. Every stored field is mapped, because
// Create/Update write the whole document.
public sealed record PolicyDocument
{
    public const string DocumentType = "Policy";
    public const string DefaultTenant = "claims";

    public required string Id { get; init; }
    public string Type { get; init; } = DocumentType;
    public required string PartitionKey { get; init; }
    public string Tenant { get; init; } = DefaultTenant;

    public required ClientRef Client { get; init; }
    public required SchemeRef Scheme { get; init; }

    public required string PolicyType { get; init; }
    public required string PolicyNumber { get; init; }
    public required string CoverType { get; init; }
    public DateTimeOffset StartDate { get; init; }
    public DateTimeOffset? EndDate { get; init; }
    public bool Cancelled { get; init; }
    public DateTimeOffset? CancelledDate { get; init; }
    public int? YearOfAccount { get; init; }
    public string? ClassOfBusiness { get; init; }
    public string? SubClassOfBusiness { get; init; }
    public string? TypeOfInsurer { get; init; }
    public decimal? Deductible { get; init; }
    public string? Currency { get; init; }

    // From the policy event mapping. All optional for now; which are required comes with the events.
    public string? PolicyRef { get; init; }
    public string? ContractName { get; init; }
    public string? PolicyName { get; init; }
    public string? Jurisdiction { get; init; }
    public string? Region { get; init; }
    public string? PolicyTriggerDate { get; init; }
    public string? VehicleUse { get; init; }
    public bool UninsuredLossRecovery { get; init; }
    public decimal? Aggregate { get; init; }
    public bool Imprest { get; init; }
    public decimal? ImprestTransactionLimit { get; init; }       // only when Imprest
    public bool AssociatedRefundAccount { get; init; }
    public decimal? NonRankingExcess { get; init; }              // only when AssociatedRefundAccount

    public EntityRef? Insurer { get; init; }
    public EntityRef? ReInsurer { get; init; }
    public EntityRef? Captive { get; init; }
    public IReadOnlyList<EntityRef> Brokers { get; init; } = [];
    public IReadOnlyList<Policyholder> Policyholders { get; init; } = [];
    public IReadOnlyList<Driver> Drivers { get; init; } = [];
    public AnyDriverUnnamed AnyDriverUnnamed { get; init; } = new();
    public Excess Excess { get; init; } = new();
    public IReadOnlyList<Vehicle> Vehicles { get; init; } = [];

    // Audit. CreatedBy / UpdatedBy come later, from the user's token.
    public DateTimeOffset CreatedAt { get; init; }
    public DateTimeOffset UpdatedAt { get; init; }
}

// References to documents in other containers: id + a snapshot of the name.
public sealed record ClientRef(string ClientId, string Name);
public sealed record SchemeRef(string SchemeId, string Name);
public sealed record EntityRef(string EntityId, string Name);

// A policyholder is an Organisation (Name) or a Person (Title/FirstName/.../LastName).
public sealed record Policyholder
{
    public string Id { get; init; } = "";
    public bool IsLead { get; init; }
    public string Type { get; init; } = "";
    public string? Name { get; init; }
    public string? Title { get; init; }
    public string? FirstName { get; init; }
    public string? MiddleName { get; init; }
    public string? LastName { get; init; }
    public DateOnly? DateOfBirth { get; init; }
    public string? Email { get; init; }
    public string? Phone { get; init; }
    public Address? Address { get; init; }
    public Vulnerability? Vulnerability { get; init; }
    public Excess? ExcessOverride { get; init; }
}

public sealed record Driver
{
    public string Id { get; init; } = "";
    public string? Title { get; init; }
    public string? FirstName { get; init; }
    public string? MiddleName { get; init; }
    public string? LastName { get; init; }
    public DateOnly? DateOfBirth { get; init; }
    public string? Email { get; init; }
    public string? Phone { get; init; }
    public Address? Address { get; init; }
    public DateOnly? StartDate { get; init; }
    public DateOnly? EndDate { get; init; }
    public Vulnerability? Vulnerability { get; init; }
    public Excess? ExcessOverride { get; init; }
}

public sealed record AnyDriverUnnamed
{
    public bool Enabled { get; init; }
    public Excess? ExcessOverride { get; init; }
}

public sealed record Vehicle
{
    // Kept across edits: claims will point at a vehicle.
    public string Id { get; init; } = "";
    public string Registration { get; init; } = "";
    public DateOnly? RegistrationDate { get; init; }
    public string? RegisteredOwner { get; init; }
    public string? VehicleType { get; init; }
    public string? Make { get; init; }
    public string? Model { get; init; }
    public string? Fuel { get; init; }
    public decimal? Value { get; init; }
    public int? AnnualMileage { get; init; }
    public int? CurrentMileage { get; init; }

    // null = none
    public string? SecurityDevice { get; init; }
    public string? Modifications { get; init; }

    public bool TrackingFitted { get; init; }
    public bool GaragedOvernight { get; init; }
    public bool LeftHandDrive { get; init; }
    public bool TrailerAttached { get; init; }
    public bool HazardousGoods { get; init; }
    public bool CarriesSignage { get; init; }

    public string? Notes { get; init; }

    // Cover on this policy: on a fleet, vehicles come on and off cover.
    public DateOnly? StartDate { get; init; }
    public DateOnly? EndDate { get; init; }
}

public sealed record Vulnerability(string? Adaptation, string? Other);

// Used for the policy excess and for per-person overrides (where only some values are set).
public sealed record Excess
{
    public ExcessAmount? AccidentalDamage { get; init; }
    public ExcessAmount? GlassReplacement { get; init; }
    public ExcessAmount? GlassRepair { get; init; }
    public ExcessAmount? FireAndTheft { get; init; }
    public ExcessAmount? MaliciousDamage { get; init; }
    public ExcessAmount? Contents { get; init; }

    public IEnumerable<ExcessAmount?> All() =>
        [AccidentalDamage, GlassReplacement, GlassRepair, FireAndTheft, MaliciousDamage, Contents];
}

public sealed record ExcessAmount(decimal? Compulsory, decimal? Voluntary);

public static class PersonNames
{
    // "Mr John Smith" for a person, the organisation name for an organisation.
    public static string DisplayName(this Policyholder holder) => holder.Type == "Organisation"
        ? holder.Name ?? ""
        : Join(holder.Title, holder.FirstName, holder.MiddleName, holder.LastName);

    public static string DisplayName(this Driver driver) =>
        Join(driver.Title, driver.FirstName, driver.MiddleName, driver.LastName);

    private static string Join(params string?[] parts) =>
        string.Join(' ', parts.Where(p => !string.IsNullOrWhiteSpace(p)));
}
