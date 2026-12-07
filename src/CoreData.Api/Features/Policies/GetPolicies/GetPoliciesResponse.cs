using CoreData.Api.Features.Policies.Shared;
namespace CoreData.Api.Features.Policies.GetPolicies;

public sealed record GetPoliciesResponse
{
    public required IReadOnlyList<PolicySummary> Items { get; init; }

    public static GetPoliciesResponse FromDocuments(IEnumerable<PolicyDocument> documents) => new()
    {
        Items = documents.Select(PolicySummary.FromDocument).ToList(),
    };
}

// One row of the policy list.
public sealed record PolicySummary
{
    public required string Id { get; init; }
    public required string PolicyNumber { get; init; }
    public required string PolicyType { get; init; }
    public string? ClassOfBusiness { get; init; }
    public required string ClientName { get; init; }
    public required string SchemeName { get; init; }
    public required string LeadPolicyholder { get; init; }
    public DateTimeOffset StartDate { get; init; }
    public DateTimeOffset? EndDate { get; init; }
    public bool Cancelled { get; init; }

    public static PolicySummary FromDocument(PolicyDocument doc) => new()
    {
        Id = doc.Id,
        PolicyNumber = doc.PolicyNumber,
        PolicyType = doc.PolicyType,
        ClassOfBusiness = doc.ClassOfBusiness,
        ClientName = doc.Client.Name,
        SchemeName = doc.Scheme.Name,
        LeadPolicyholder = doc.Policyholders.FirstOrDefault(p => p.IsLead)?.DisplayName() ?? "",
        StartDate = doc.StartDate,
        EndDate = doc.EndDate,
        Cancelled = doc.Cancelled,
    };
}
