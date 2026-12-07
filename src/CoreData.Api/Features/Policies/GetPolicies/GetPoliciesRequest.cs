using Microsoft.AspNetCore.Http;

namespace CoreData.Api.Features.Policies.GetPolicies;

public sealed record GetPoliciesRequest
{
    public string? PolicyType { get; init; }
    public string? ClassOfBusiness { get; init; }
    public string? Search { get; init; }

    // Empty query values are treated as "no filter".
    public static GetPoliciesRequest FromQuery(IQueryCollection query) => new()
    {
        PolicyType = NullIfEmpty(query["policyType"]),
        ClassOfBusiness = NullIfEmpty(query["classOfBusiness"]),
        Search = NullIfEmpty(query["search"]),
    };

    private static string? NullIfEmpty(string? value) =>
        string.IsNullOrWhiteSpace(value) ? null : value.Trim();
}
