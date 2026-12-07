using FluentValidation;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;
using CoreData.Api.Shared.Http;

namespace CoreData.Api.Features.Policies.GetPolicies;

// GET /api/v1/policies?policyType=Fleet&classOfBusiness=Motor&search=phelan
public sealed class GetPoliciesFunc(GetPoliciesHandler handler, IValidator<GetPoliciesRequest> validator)
{
    [Function("GetPolicies")]
    public async Task<IActionResult> Run(
        [HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "v1/policies")] HttpRequest req,
        CancellationToken ct)
    {
        var request = GetPoliciesRequest.FromQuery(req.Query);

        var validation = await validator.ValidateAsync(request, ct);
        if (!validation.IsValid) return validation.ToBadRequest();

        var response = await handler.HandleAsync(request, ct);
        return new OkObjectResult(response);
    }
}
