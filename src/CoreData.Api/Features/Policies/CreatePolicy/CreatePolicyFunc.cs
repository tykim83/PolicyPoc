using CoreData.Api.Shared.Http;
using FluentValidation;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;

namespace CoreData.Api.Features.Policies.CreatePolicy;

// POST /api/v1/policies
public sealed class CreatePolicyFunc(CreatePolicyHandler handler, IValidator<CreatePolicyRequest> validator)
{
    [Function("CreatePolicy")]
    public async Task<IActionResult> Run(
        [HttpTrigger(AuthorizationLevel.Anonymous, "post", Route = "v1/policies")] HttpRequest req,
        CancellationToken ct)
    {
        var request = await CreatePolicyRequest.FromBodyAsync(req, ct);

        var validation = await validator.ValidateAsync(request, ct);
        if (!validation.IsValid) return validation.ToBadRequest();

        var result = await handler.HandleAsync(request, ct);
        return result.ToActionResult(response =>
        {
            req.HttpContext.Response.Headers.ETag = response.ETag;
            return new CreatedResult($"/api/v1/policies/{response.Id}", response);
        });
    }
}
