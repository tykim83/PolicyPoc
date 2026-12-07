using CoreData.Api.Features.Policies.Shared;
using CoreData.Api.Shared.Http;
using Microsoft.AspNetCore.Http;

namespace CoreData.Api.Features.Policies.CreatePolicy;

// Same fields as the wizard form (see PolicyForm).
public sealed record CreatePolicyRequest : PolicyForm
{
    public static Task<CreatePolicyRequest> FromBodyAsync(HttpRequest req, CancellationToken ct) =>
        RequestBody.ReadAsync<CreatePolicyRequest>(req, ct);
}
