using CoreData.Api.Features.Entities.Shared;
using CoreData.Api.Shared.Http;
using FluentValidation;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;

namespace CoreData.Api.Features.Entities.UpdateEntity;

// PUT /api/v1/entities/{id} – change an entity, e.g. add an address to a policyholder from the policy wizard.
public sealed class UpdateEntityFunc(UpdateEntityHandler handler, IValidator<EntityFormRequest> validator)
{
    [Function("UpdateEntity")]
    public async Task<IActionResult> Run(
        [HttpTrigger(AuthorizationLevel.Anonymous, "put", Route = "v1/entities/{id}")] HttpRequest req,
        string id,
        CancellationToken ct)
    {
        var request = await RequestBody.ReadAsync<EntityFormRequest>(req, ct);

        var validation = await validator.ValidateAsync(request, ct);
        if (!validation.IsValid) return validation.ToBadRequest();

        var result = await handler.HandleAsync(id, request, ct);
        return result.ToActionResult(response => new OkObjectResult(response));
    }
}
