using CoreData.Api.Features.Clients.Shared;
using CoreData.Api.Shared.Cosmos;

namespace CoreData.Api.Features.Clients.GetClients;

public sealed class GetClientsHandler(CosmosContainers cosmos)
{
    public async Task<GetClientsResponse> HandleAsync(CancellationToken ct)
    {
        var documents = await cosmos.Client.GetItemLinqQueryable<ClientDocument>()
            .Where(c => c.Type == ClientDocument.DocumentType && c.Active)
            .OrderBy(c => c.Name)
            .ToListAsync(ct);

        return GetClientsResponse.FromDocuments(documents);
    }
}
