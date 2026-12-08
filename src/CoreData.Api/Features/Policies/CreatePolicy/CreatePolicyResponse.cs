using CoreData.Api.Features.Policies.Shared;

namespace CoreData.Api.Features.Policies.CreatePolicy;

public sealed record CreatePolicyResponse
{
    public required string Id { get; init; }
    public required string PolicyNumber { get; init; }

    public static CreatePolicyResponse FromDocument(PolicyDocument doc) => new()
    {
        Id = doc.Id,
        PolicyNumber = doc.PolicyNumber,
    };
}
