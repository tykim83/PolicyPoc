using CoreData.Api.Features.Policies.Shared;
using CoreData.Api.Shared.Http;
using FluentValidation;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;

namespace CoreData.Api.Features.Policies.UpdatePolicy;

// PUT /api/v1/policies/{id} – replaces the editable fields of a policy.
public sealed class UpdatePolicyFunc(UpdatePolicyHandler handler, IValidator<PolicyFormRequest> validator)
{
    [Function("UpdatePolicy")]
    public async Task<IActionResult> Run(
        [HttpTrigger(AuthorizationLevel.Anonymous, "put", Route = "v1/policies/{id}")] HttpRequest req,
        string id,
        CancellationToken ct)
    {
        var request = await RequestBody.ReadAsync<PolicyFormRequest>(req, ct);

        var validation = await validator.ValidateAsync(request, ct);
        if (!validation.IsValid) return validation.ToBadRequest();

        var result = await handler.HandleAsync(id, request, ct);
        return result.ToActionResult(response => new OkObjectResult(response));
    }
}
