using CoreData.Api.Features.Policies.Shared;

namespace CoreData.Api.Features.Policies.UpdatePolicy;

public sealed record UpdatePolicyResponse
{
    public required string Id { get; init; }
    public required string PolicyNumber { get; init; }

    public static UpdatePolicyResponse FromDocument(PolicyDocument doc) => new()
    {
        Id = doc.Id,
        PolicyNumber = doc.PolicyNumber,
    };
}
