namespace CoreData.Api.Features.Policies.Shared;

// What the user fills in on the Add/Edit policy wizard.
// The request of both CreatePolicy and UpdatePolicy (POST and PUT /policies); Update gets the id from the route.
// Names (client, scheme, insurer, brokers) are not sent: the server looks them up from the ids.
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

    public string? InsurerId { get; init; }
    public IReadOnlyList<string> BrokerIds { get; init; } = [];

    public IReadOnlyList<Policyholder> Policyholders { get; init; } = [];
    public IReadOnlyList<Driver> Drivers { get; init; } = [];
    public AnyDriverUnnamed AnyDriverUnnamed { get; init; } = new();
    public Excess Excess { get; init; } = new();
    public IReadOnlyList<Vehicle> Vehicles { get; init; } = [];

    // Builds the stored document. People keep their id (other data can point at them);
    // new people get one. The first policyholder is the lead.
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
        YearOfAccount = PolicyType == PolicyLookups.Fleet ? YearOfAccount : null,
        ClassOfBusiness = ClassOfBusiness,
        SubClassOfBusiness = SubClassOfBusiness,
        TypeOfInsurer = refs.ClientType,
        Deductible = Deductible,
        Currency = Currency,
        Insurer = refs.Insurer,
        Brokers = refs.Brokers,
        Policyholders = Policyholders.Select((h, i) => h with { Id = KeepOrNewId(h.Id), IsLead = i == 0 }).ToList(),
        Drivers = Drivers.Select(d => d with { Id = KeepOrNewId(d.Id) }).ToList(),
        AnyDriverUnnamed = AnyDriverUnnamed,
        Excess = Excess,
        Vehicles = Vehicles.Select(v => v with { Id = KeepOrNewId(v.Id), Registration = PolicyLookups.NormalizeRegistration(v.Registration) }).ToList(),
    };

    private static string KeepOrNewId(string? id) => string.IsNullOrWhiteSpace(id) ? Guid.NewGuid().ToString() : id;
}
