using CoreData.Api.Shared.Http;
using FluentValidation;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;

namespace CoreData.Api.Features.Policies.UpdatePolicy;

// PUT /api/v1/policies/{id} – replaces the editable fields of a policy.
// Needs If-Match with the ETag from GET: 428 without it, 412 when someone else saved first.
public sealed class UpdatePolicyFunc(UpdatePolicyHandler handler, IValidator<UpdatePolicyRequest> validator)
{
    [Function("UpdatePolicy")]
    public async Task<IActionResult> Run(
        [HttpTrigger(AuthorizationLevel.Anonymous, "put", Route = "v1/policies/{id}")] HttpRequest req,
        string id,
        CancellationToken ct)
    {
        if (string.IsNullOrEmpty(req.Headers.IfMatch)) return Problems.PreconditionRequired();

        var request = await UpdatePolicyRequest.FromHttpAsync(id, req, ct);

        var validation = await validator.ValidateAsync(request, ct);
        if (!validation.IsValid) return validation.ToBadRequest();

        var result = await handler.HandleAsync(request, ct);
        return result.ToActionResult(response =>
        {
            req.HttpContext.Response.Headers.ETag = response.ETag;
            return new OkObjectResult(response);
        });
    }
}
