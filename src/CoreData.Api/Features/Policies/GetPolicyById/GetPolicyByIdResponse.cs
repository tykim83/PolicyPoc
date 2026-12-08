using CoreData.Api.Features.Entities.Shared;
using CoreData.Api.Features.Policies.Shared;
using CoreData.Api.Shared.Model;

namespace CoreData.Api.Features.Policies.GetPolicyById;

// The whole policy: used by the detail page and to pre-fill the Edit wizard.
// Same shape as the stored document, without the storage fields (type, partitionKey, tenant),
// and with each policyholder's details and selected addresses read from its entity.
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
    public required IReadOnlyList<PolicyholderDetail> Policyholders { get; init; }
    public required IReadOnlyList<Driver> Drivers { get; init; }
    public required AnyDriverUnnamed AnyDriverUnnamed { get; init; }
    public required Excess Excess { get; init; }
    public required IReadOnlyList<Vehicle> Vehicles { get; init; }

    public DateTimeOffset CreatedAt { get; init; }
    public DateTimeOffset UpdatedAt { get; init; }

    public static GetPolicyByIdResponse FromDocument(PolicyDocument doc, IReadOnlyDictionary<string, EntityDocument> entities) => new()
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
        Policyholders = doc.Policyholders.Select(h => PolicyholderDetail.From(h, entities.GetValueOrDefault(h.EntityId))).ToList(),
        Drivers = doc.Drivers,
        AnyDriverUnnamed = doc.AnyDriverUnnamed,
        Excess = doc.Excess,
        Vehicles = doc.Vehicles,
        CreatedAt = doc.CreatedAt,
        UpdatedAt = doc.UpdatedAt,
    };
}

// A policyholder on this policy: the link and excess from the policy, the rest from the entity.
// Addresses = only the ones selected for this policy. If the entity is gone, only the stored name is left.
public sealed record PolicyholderDetail
{
    public required string EntityId { get; init; }
    public required string Name { get; init; }
    public bool IsLead { get; init; }
    public string? EntityType { get; init; }
    public string? Title { get; init; }
    public string? FirstName { get; init; }
    public string? MiddleName { get; init; }
    public string? LastName { get; init; }
    public DateOnly? DateOfBirth { get; init; }
    public Vulnerability? Vulnerability { get; init; }
    public string? Email { get; init; }
    public string? Phone { get; init; }
    public required IReadOnlyList<string> AddressIds { get; init; }
    public required IReadOnlyList<Address> Addresses { get; init; }
    public Excess? ExcessOverride { get; init; }

    public static PolicyholderDetail From(Policyholder holder, EntityDocument? entity) => new()
    {
        EntityId = holder.EntityId,
        Name = entity?.Name ?? holder.Name,
        IsLead = holder.IsLead,
        EntityType = entity?.EntityType,
        Title = entity?.Title,
        FirstName = entity?.FirstName,
        MiddleName = entity?.MiddleName,
        LastName = entity?.LastName,
        DateOfBirth = entity?.DateOfBirth,
        Vulnerability = entity?.Vulnerability,
        Email = entity?.Email,
        Phone = entity?.Phone,
        AddressIds = holder.AddressIds,
        Addresses = entity?.Addresses.Where(a => holder.AddressIds.Contains(a.Id)).ToList() ?? [],
        ExcessOverride = holder.ExcessOverride,
    };
}
