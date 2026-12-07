namespace CoreData.Api.Features.Clients.Shared;

// A client as stored in the "client" container (partition key = id). Schemes live inside the client.
public sealed record ClientDocument
{
    public const string DocumentType = "Client";

    public required string Id { get; init; }
    public required string Type { get; init; }
    public required string PartitionKey { get; init; }
    public required string Name { get; init; }
    public required string ClientType { get; init; }
    public IReadOnlyList<Scheme> Schemes { get; init; } = [];
    public bool Active { get; init; }
}

public sealed record Scheme(string Id, string Name, IReadOnlyList<string> Currencies);
