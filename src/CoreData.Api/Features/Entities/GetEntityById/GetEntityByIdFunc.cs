using CoreData.Api.Shared.Http;
using FluentValidation;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;

namespace CoreData.Api.Features.Entities.GetEntityById;

// GET /api/v1/entities/{id}
public sealed class GetEntityByIdFunc(GetEntityByIdHandler handler, IValidator<GetEntityByIdRequest> validator)
{
    [Function("GetEntityById")]
    public async Task<IActionResult> Run(
        [HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "v1/entities/{id}")] HttpRequest req,
        string id,
        CancellationToken ct)
    {
        var request = GetEntityByIdRequest.FromRoute(id);

        var validation = await validator.ValidateAsync(request, ct);
        if (!validation.IsValid) return validation.ToBadRequest();

        var response = await handler.HandleAsync(request, ct);
        return response is null ? Problems.NotFound() : new OkObjectResult(response);
    }
}
