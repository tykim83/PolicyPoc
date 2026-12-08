using CoreData.Api.Features.Entities.Shared;
using CoreData.Api.Shared.Http;
using FluentValidation;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;

namespace CoreData.Api.Features.Entities.CreateEntity;

// POST /api/v1/entities – a new organisation or person (e.g. an insurer or policyholder created from the policy wizard).
public sealed class CreateEntityFunc(CreateEntityHandler handler, IValidator<EntityFormRequest> validator)
{
    [Function("CreateEntity")]
    public async Task<IActionResult> Run(
        [HttpTrigger(AuthorizationLevel.Anonymous, "post", Route = "v1/entities")] HttpRequest req,
        CancellationToken ct)
    {
        var request = await RequestBody.ReadAsync<EntityFormRequest>(req, ct);

        var validation = await validator.ValidateAsync(request, ct);
        if (!validation.IsValid) return validation.ToBadRequest();

        var result = await handler.HandleAsync(request, ct);
        return result.ToActionResult(response => new CreatedResult($"/api/v1/entities/{response.Id}", response));
    }
}
