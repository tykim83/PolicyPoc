using CoreData.Api.Shared.Http;
using FluentValidation;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;

namespace CoreData.Api.Features.Entities.GetEntities;

// GET /api/v1/entities?role=Insurer – active organisations and people, optionally by role.
public sealed class GetEntitiesFunc(GetEntitiesHandler handler, IValidator<GetEntitiesRequest> validator)
{
    [Function("GetEntities")]
    public async Task<IActionResult> Run(
        [HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "v1/entities")] HttpRequest req,
        CancellationToken ct)
    {
        var request = GetEntitiesRequest.FromQuery(req.Query);

        var validation = await validator.ValidateAsync(request, ct);
        if (!validation.IsValid) return validation.ToBadRequest();

        var response = await handler.HandleAsync(request, ct);
        return new OkObjectResult(response);
    }
}
