using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;

namespace CoreData.Api.Features.Clients.GetClients;

// GET /api/v1/clients – active clients with their schemes, for the policy wizard.
// No input, so this feature has no Request or Validator.
public sealed class GetClientsFunc(GetClientsHandler handler)
{
    [Function("GetClients")]
    public async Task<IActionResult> Run(
        [HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "v1/clients")] HttpRequest req,
        CancellationToken ct)
    {
        var response = await handler.HandleAsync(ct);
        return new OkObjectResult(response);
    }
}
