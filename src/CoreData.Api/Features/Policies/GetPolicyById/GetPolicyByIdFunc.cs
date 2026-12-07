using FluentValidation;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;
using CoreData.Api.Shared.Http;

namespace CoreData.Api.Features.Policies.GetPolicyById;

// GET /api/v1/policies/{id}
public sealed class GetPolicyByIdFunc(GetPolicyByIdHandler handler, IValidator<GetPolicyByIdRequest> validator)
{
    [Function("GetPolicyById")]
    public async Task<IActionResult> Run(
        [HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "v1/policies/{id}")] HttpRequest req,
        string id,
        CancellationToken ct)
    {
        var request = GetPolicyByIdRequest.FromRoute(id);

        var validation = await validator.ValidateAsync(request, ct);
        if (!validation.IsValid) return validation.ToBadRequest();

        var response = await handler.HandleAsync(request, ct);
        if (response is null) return Problems.NotFound();

        req.HttpContext.Response.Headers.ETag = response.ETag;
        return new OkObjectResult(response);
    }
}
