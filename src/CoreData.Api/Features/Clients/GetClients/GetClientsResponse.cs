using CoreData.Api.Features.Clients.Shared;
namespace CoreData.Api.Features.Clients.GetClients;

public sealed record GetClientsResponse
{
    public required IReadOnlyList<ClientItem> Items { get; init; }

    public static GetClientsResponse FromDocuments(IEnumerable<ClientDocument> documents) => new()
    {
        Items = documents.Select(ClientItem.FromDocument).ToList(),
    };
}

public sealed record ClientItem
{
    public required string Id { get; init; }
    public required string Name { get; init; }
    public required string ClientType { get; init; }
    public required IReadOnlyList<SchemeItem> Schemes { get; init; }

    public static ClientItem FromDocument(ClientDocument doc) => new()
    {
        Id = doc.Id,
        Name = doc.Name,
        ClientType = doc.ClientType,
        Schemes = doc.Schemes.Select(SchemeItem.FromScheme).ToList(),
    };
}

public sealed record SchemeItem
{
    public required string Id { get; init; }
    public required string Name { get; init; }
    public required IReadOnlyList<string> Currencies { get; init; }

    public static SchemeItem FromScheme(Scheme scheme) => new()
    {
        Id = scheme.Id,
        Name = scheme.Name,
        Currencies = scheme.Currencies,
    };
}
