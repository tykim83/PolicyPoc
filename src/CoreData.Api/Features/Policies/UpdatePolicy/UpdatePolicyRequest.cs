using System.Text.Json.Serialization;
using CoreData.Api.Features.Policies.Shared;
using CoreData.Api.Shared.Http;
using Microsoft.AspNetCore.Http;

namespace CoreData.Api.Features.Policies.UpdatePolicy;

// Same fields as the wizard form (see PolicyForm), plus the id from the route
// and the ETag from the If-Match header.
public sealed record UpdatePolicyRequest : PolicyForm
{
    [JsonIgnore]
    public string Id { get; init; } = "";

    [JsonIgnore]
    public string IfMatch { get; init; } = "";

    public static async Task<UpdatePolicyRequest> FromHttpAsync(string id, HttpRequest req, CancellationToken ct)
    {
        var body = await RequestBody.ReadAsync<UpdatePolicyRequest>(req, ct);
        return body with { Id = id, IfMatch = req.Headers.IfMatch.ToString() };
    }
}
