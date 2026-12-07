using System.Text.Json.Serialization;
using CoreData.Api.Features.Policies.Shared;

namespace CoreData.Api.Features.Policies.CreatePolicy;

public sealed record CreatePolicyResponse
{
    public required string Id { get; init; }
    public required string PolicyNumber { get; init; }

    // Sent as the ETag header, not in the body.
    [JsonIgnore]
    public string ETag { get; init; } = "";

    public static CreatePolicyResponse FromDocument(PolicyDocument doc, string etag) => new()
    {
        Id = doc.Id,
        PolicyNumber = doc.PolicyNumber,
        ETag = etag,
    };
}
