using CoreData.Api.Shared.Model;

namespace CoreData.Api.Features.Policies.Shared;

// What the user fills in on the Add/Edit policy wizard.
// The request of both CreatePolicy and UpdatePolicy (POST and PUT /policies); Update gets the id from the route.
// Names (client, scheme, insurer, re-insurer, captive, brokers, policyholders) are not sent: the server looks them up from the ids.
// A policyholder is sent as { entityId, addressIds, excessOverride }.
public sealed record PolicyFormRequest
{
    public string ClientId { get; init; } = "";
    public string SchemeId { get; init; } = "";

    public string PolicyType { get; init; } = "";
    public string PolicyNumber { get; init; } = "";
    public string CoverType { get; init; } = "";
    public DateTimeOffset? StartDate { get; init; }
    public DateTimeOffset? EndDate { get; init; }
    public bool Cancelled { get; init; }
    public DateTimeOffset? CancelledDate { get; init; }
    public int? YearOfAccount { get; init; }
    public string? ClassOfBusiness { get; init; }
    public string? SubClassOfBusiness { get; init; }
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
    public decimal? ImprestTransactionLimit { get; init; }
    public bool AssociatedRefundAccount { get; init; }
    public decimal? NonRankingExcess { get; init; }

    public string? InsurerId { get; init; }
    public string? ReInsurerId { get; init; }
    public string? CaptiveId { get; init; }
    public IReadOnlyList<string> BrokerIds { get; init; } = [];

    public IReadOnlyList<Policyholder> Policyholders { get; init; } = [];
    public IReadOnlyList<Driver> Drivers { get; init; } = [];
    public AnyDriverUnnamed AnyDriverUnnamed { get; init; } = new();
    public Excess Excess { get; init; } = new();
    public IReadOnlyList<Vehicle> Vehicles { get; init; } = [];

    // Builds the stored document. Drivers, vehicles and addresses keep their id (other data can point at them);
    // new ones get one. The first policyholder is the lead.
    public PolicyDocument ToDocument(string id, PolicyReferences refs) => new()
    {
        Id = id,
        PartitionKey = refs.Client.ClientId,
        Client = refs.Client,
        Scheme = refs.Scheme,
        PolicyType = PolicyType,
        PolicyNumber = PolicyNumber.Trim(),
        CoverType = CoverType,
        StartDate = StartDate!.Value,
        EndDate = EndDate,
        Cancelled = Cancelled,
        CancelledDate = Cancelled ? CancelledDate : null,
        YearOfAccount = PolicyType == PolicyRules.Fleet ? YearOfAccount : null,
        ClassOfBusiness = ClassOfBusiness,
        SubClassOfBusiness = SubClassOfBusiness,
        TypeOfInsurer = refs.ClientType,
        Deductible = Deductible,
        Currency = Currency,
        PolicyRef = PolicyRef?.Trim(),
        ContractName = ContractName?.Trim(),
        PolicyName = PolicyName?.Trim(),
        Jurisdiction = Jurisdiction,
        Region = Region,
        PolicyTriggerDate = PolicyTriggerDate,
        VehicleUse = VehicleUse,
        UninsuredLossRecovery = UninsuredLossRecovery,
        Aggregate = Aggregate,
        Imprest = Imprest,
        ImprestTransactionLimit = Imprest ? ImprestTransactionLimit : null,
        AssociatedRefundAccount = AssociatedRefundAccount,
        NonRankingExcess = AssociatedRefundAccount ? NonRankingExcess : null,
        Insurer = refs.Insurer,
        ReInsurer = refs.ReInsurer,
        Captive = refs.Captive,
        Brokers = refs.Brokers,
        Policyholders = Policyholders.Select((h, i) => h with
        {
            Name = refs.Policyholders[h.EntityId].Name,
            IsLead = i == 0,
            AddressIds = h.AddressIds.Distinct().ToList(),
        }).ToList(),
        Drivers = Drivers.Select(d => d with { Id = Ids.KeepOrNew(d.Id), Addresses = Address.WithIds(d.Addresses) }).ToList(),
        AnyDriverUnnamed = AnyDriverUnnamed,
        Excess = Excess,
        Vehicles = Vehicles.Select(v => v with { Id = Ids.KeepOrNew(v.Id), Registration = PolicyRules.NormalizeRegistration(v.Registration) }).ToList(),
    };
}
