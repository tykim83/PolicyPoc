using CoreData.Api.Features.Policies.Shared;

namespace CoreData.Api.Features.Policies.GetPolicyById;

// The whole policy: used by the detail page and to pre-fill the Edit wizard.
// Same shape as the stored document, without the storage fields (type, partitionKey, tenant).
public sealed record GetPolicyByIdResponse
{
    public required string Id { get; init; }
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
    public required IReadOnlyList<EntityRef> Brokers { get; init; }
    public required IReadOnlyList<Policyholder> Policyholders { get; init; }
    public required IReadOnlyList<Driver> Drivers { get; init; }
    public required AnyDriverUnnamed AnyDriverUnnamed { get; init; }
    public required Excess Excess { get; init; }
    public required IReadOnlyList<Vehicle> Vehicles { get; init; }

    public DateTimeOffset CreatedAt { get; init; }
    public DateTimeOffset UpdatedAt { get; init; }

    public static GetPolicyByIdResponse FromDocument(PolicyDocument doc) => new()
    {
        Id = doc.Id,
        Client = doc.Client,
        Scheme = doc.Scheme,
        PolicyType = doc.PolicyType,
        PolicyNumber = doc.PolicyNumber,
        CoverType = doc.CoverType,
        StartDate = doc.StartDate,
        EndDate = doc.EndDate,
        Cancelled = doc.Cancelled,
        CancelledDate = doc.CancelledDate,
        YearOfAccount = doc.YearOfAccount,
        ClassOfBusiness = doc.ClassOfBusiness,
        SubClassOfBusiness = doc.SubClassOfBusiness,
        TypeOfInsurer = doc.TypeOfInsurer,
        Deductible = doc.Deductible,
        Currency = doc.Currency,
        PolicyRef = doc.PolicyRef,
        ContractName = doc.ContractName,
        PolicyName = doc.PolicyName,
        Jurisdiction = doc.Jurisdiction,
        Region = doc.Region,
        PolicyTriggerDate = doc.PolicyTriggerDate,
        VehicleUse = doc.VehicleUse,
        UninsuredLossRecovery = doc.UninsuredLossRecovery,
        Aggregate = doc.Aggregate,
        Imprest = doc.Imprest,
        ImprestTransactionLimit = doc.ImprestTransactionLimit,
        AssociatedRefundAccount = doc.AssociatedRefundAccount,
        NonRankingExcess = doc.NonRankingExcess,
        Insurer = doc.Insurer,
        ReInsurer = doc.ReInsurer,
        Captive = doc.Captive,
        Brokers = doc.Brokers,
        Policyholders = doc.Policyholders,
        Drivers = doc.Drivers,
        AnyDriverUnnamed = doc.AnyDriverUnnamed,
        Excess = doc.Excess,
        Vehicles = doc.Vehicles,
        CreatedAt = doc.CreatedAt,
        UpdatedAt = doc.UpdatedAt,
    };
}
